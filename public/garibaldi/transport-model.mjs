import { TODAY, createDocumentRequest, submitContribution, reviewContribution, addEvent } from './model.mjs?v=20261217-2';

// How each freight company returns a signed proof of delivery. One workflow per
// company; every customer it delivers to shares it. All companies are fictional.
export const transportSteps=[
  {id:'trigger',key:'trTrigger',glyph:'truck'},
  {id:'search',key:'trSearch',glyph:'search'},
  {id:'contact',key:'trContact',glyph:'send'},
  {id:'call',key:'trCall',glyph:'phone'},
  {id:'validate',key:'trValidate',glyph:'check'},
  {id:'attach',key:'trAttach',glyph:'file'},
];
// Always last: a person takes over after the configured number of follow-ups.
export const escalationStep={id:'exception',key:'trEscalate',glyph:'users'};

const carrierByCustomer={
  'Salmones Bahía Lenga':'Transportes Cordillera Azul',
  'Maderas Quillay':'Carga Austral Coirón','Embalajes Tres Cumbres':'Carga Austral Coirón',
  'Embotelladora Valle Alerce':'Transportes Punta Arrayán','Alimentos Los Peumos':'Transportes Punta Arrayán',
  'Metales Sierra Ocre':'Fletes Sierra Regia',
  'Redwood Crest Lumber':'Timberline Crest Freight',
  'Conservas Puerto Coral':'Cargas Litoral Quebrada',
};
const receiptOf=row=>row.docs.find(doc=>doc.kind==='receipt');
// Services carry no delivery, so they have no freight company.
export const carrierFor=row=>receiptOf(row)?carrierByCustomer[row.customer]||null:null;
export const deliveryRef=row=>row.documentRequest?.deliveryRef||`DN-${row.id.slice(-4)}`;

const defaults={
  trigger:'delivery',tms:true,mailbox:true,portal:false,portalCheckHours:4,
  channel:'email',contactAfterHours:0,reminderHours:24,maxReminders:2,
  call:true,callAfterHours:4,callFrom:9,callTo:18,
  requestReplacement:true,escalateAfter:5,escalateTo:'logistics',
};
const carrier=(contact,phone,email,portalHost,notes,config)=>({contact,phone,email,portalHost,notes,config:{...defaults,...config}});
const directory=()=>({
  'Transportes Cordillera Azul':carrier('Marcela Fuentes','+56 2 5550 0142','despacho@cordilleraazul.example',null,[
    'Responde más rápido por teléfono después de las 10:00, cuando termina la salida de camiones.',
    'El comprobante debe mostrar firma, fecha y guía de entrega.',
  ],{}),
  'Carga Austral Coirón':carrier('Mesa de ayuda','+56 2 5550 0178','clientes@australcoiron.example','portal.australcoiron.example',[
    'Publica el comprobante en su portal entre 24 y 48 horas después de la entrega.',
    'El portal identifica cada entrega por número de guía, no por factura.',
  ],{portal:true,contactAfterHours:48}),
  'Transportes Punta Arrayán':carrier('Rodrigo Salas','+56 2 5550 0116','operaciones@puntaarrayan.example',null,[
    'No usa portal y rara vez contesta correos. Llamar directamente a operaciones.',
  ],{channel:'call',escalateAfter:4}),
  'Fletes Sierra Regia':carrier('Patricia Garza','+52 81 5550 0164','trafico@sierraregia.example',null,[
    'El operador envía la foto del comprobante por WhatsApp al terminar la ruta.',
    'Si la foto sale cortada, pedirla de nuevo antes de que el operador salga a otra ruta.',
  ],{channel:'whatsapp',reminderHours:6,escalateAfter:4}),
  'Timberline Crest Freight':carrier('Customer desk','+1 503 555 0127','pod@timberlinecrest.example','track.timberlinecrest.example',[
    'El comprobante aparece en el portal el mismo día de la entrega.',
  ],{portal:true,portalCheckHours:2,contactAfterHours:24}),
  'Cargas Litoral Quebrada':carrier('Luis Paredes','+51 1 555 0139','guias@litoralquebrada.example',null,[
    'Envía la guía de remisión firmada por correo, una por factura.',
  ],{}),
});

export function initialTransports() {
  return Object.fromEntries(Object.entries(directory()).map(([name,{config,...profile}])=>[name,{profile,enabled:true,version:2,runs:[],config}]));
}

// A follow-up is any reminder or call after the first message. Calls use what the reminders leave.
export function followUps(config) {
  const reminders=config.channel==='call'?0:config.call?config.maxReminders:config.escalateAfter;
  return {reminders,calls:config.call?Math.max(0,config.escalateAfter-reminders):0};
}

export function validTransportConfig(config) {
  const ranges={portalCheckHours:[1,72],contactAfterHours:[0,168],reminderHours:[1,168],maxReminders:[0,10],callAfterHours:[0,168],callFrom:[0,23],callTo:[1,24],escalateAfter:[1,15]};
  return Object.entries(ranges).every(([key,[min,max]])=>Number.isInteger(config[key]) && config[key]>=min && config[key]<=max)
    && config.callFrom<config.callTo
    && (config.channel!=='call' || config.call)
    // The agent calls after the reminders, so the limit must leave room for at least one call.
    && (!config.call || config.escalateAfter>followUps(config).reminders)
    && ['delivery','invoice'].includes(config.trigger) && ['email','whatsapp','call'].includes(config.channel)
    && ['logistics','manager'].includes(config.escalateTo);
}

const START=Date.parse(`${TODAY}T09:12:00Z`);
const HOUR=3600000;
const atHours=hours=>new Date(START+hours*HOUR).toISOString();
// Calls outside the carrier's hours wait for the next opening.
export function callSlot(hours,config) {
  const at=new Date(START+hours*HOUR),hour=at.getUTCHours();
  if(hour>=config.callFrom && hour<config.callTo)return at.toISOString();
  if(hour>=config.callTo)at.setUTCDate(at.getUTCDate()+1);
  at.setUTCHours(config.callFrom,0,0,0);
  return at.toISOString();
}
export const signatureValid=doc=>doc?.status==='verified' || Boolean(doc?.validation?.signature && doc.validation.delivery && doc.validation.reference);
// How a receipt arrived. Receipts already on file came through the carrier's usual route.
const routeOf=(receipt,config)=>receipt.via||(receipt.versions?.length?'email':config.portal?'portal':config.channel);
const arrival={portal:'trEventFromPortal',email:'trEventFromLink',whatsapp:'trEventFromWhatsapp',call:'trEventFromCall'};

// A deterministic preview of the carrier's rules for one delivery. Nothing is sent or dialed.
export function previewTransport(row,flow) {
  const {config,profile}=flow,receipt=receiptOf(row),trace=[];
  const {reminders,calls}=followUps(config),start=row.transportStart||0;
  const event=(step,key,state='done',params={},at=atHours(start))=>trace.push({step,key,state,params,at});
  // What happened reads in order, then what comes next.
  const finish=(status,node,attention=false)=>({id:`TR-${row.id}-${flow.runs.length+1}`,invoiceId:row.id,customer:row.customer,at:atHours(0),status,node,attention,trace:trace.sort((a,b)=>a.at.localeCompare(b.at))});
  if(!flow.enabled){event('trigger','trEventPaused','waiting');return finish('paused','trigger');}
  event('trigger',config.trigger==='delivery'?'trEventDelivery':'trEventInvoice','done',{reference:deliveryRef(row),invoice:row.id});
  const missed=(row.transportCalls||[]).length;
  const missedCalls=()=>{for(let i=0;i<missed;i++)event('call','trEventCallMissed','done',{contact:profile.contact,attempt:reminders+i+1,max:config.escalateAfter},row.transportCalls[i].at);};

  if(receipt.status!=='missing') {
    const via=routeOf(receipt,config),arrived=atHours(missed?(missed+1)/2:receipt.versions?.length?0:start);
    missedCalls();
    event(via==='portal'?'search':via==='call'?'call':'contact',arrival[via],'done',{portal:profile.portalHost||'',contact:profile.contact},arrived);
    if(!signatureValid(receipt)) {
      event('validate','wfEventSignatureMissing','blocked',{},arrived);
      if(!config.requestReplacement || (receipt.versions?.length||0)>=config.escalateAfter) {
        event('exception','trEventEscalated','done',{role:config.escalateTo},arrived);
        return finish('escalated','validate',true);
      }
      event('contact','wfEventRequestReplacement','planned',{},arrived);
      return finish('replacing','validate');
    }
    event('validate','trEventValidated','done',{},arrived);
    event('attach','trEventAttached','done',{invoice:row.id,customer:row.customer},arrived);
    return finish('received','attach');
  }

  const sources=[config.tms?'TMS':'',config.mailbox?'wfMailbox':''].filter(Boolean).join(' / ');
  if(sources)event('search','trEventSearch','done',{sources});
  if(config.portal) {
    event('search','trEventPortalEmpty','done',{portal:profile.portalHost||'',reference:deliveryRef(row)});
    event('search','trEventPortalNext','planned',{hours:config.portalCheckHours},atHours(config.portalCheckHours));
  }
  const first=start+config.contactAfterHours,stateAt=hours=>hours<=0?'done':'planned';
  if(config.channel!=='call')event('contact',config.channel==='whatsapp'?'trEventWhatsapp':'trEventLink',stateAt(first),{contact:profile.contact,email:profile.email},atHours(first));
  const reminderAt=number=>first+number*config.reminderHours;
  for(let number=1;number<=reminders;number++) {
    const state=stateAt(reminderAt(number));
    event('contact','trEventReminder',state,{attempt:number,max:config.escalateAfter},atHours(reminderAt(number)));
  }
  missedCalls();
  if(config.call && missed>=calls) {
    trace.splice(0,trace.length,...trace.filter(entry=>entry.state!=='planned')); // A person owns it now.
    event('exception','trEventEscalatedCount','done',{role:config.escalateTo,max:config.escalateAfter},row.transportCalls.at(-1).at);
    return finish('escalated','call',true);
  }
  // Each call waits for the previous follow-up, and the hand-off waits for the last one.
  let last=reminderAt(reminders);
  if(missed)last=Math.max(last,missed/2);
  for(let number=missed+1;number<=calls;number++) {
    const at=callSlot(last+config.callAfterHours,config);
    event('call','trEventCallPlanned','planned',{contact:profile.contact,attempt:reminders+number,max:config.escalateAfter},at);
    last=(Date.parse(at)-START)/HOUR;
  }
  event('exception','trEventEscalation','planned',{max:config.escalateAfter,role:config.escalateTo},atHours(last+(config.call?config.callAfterHours:config.reminderHours)));
  return finish('chasing','contact');
}

export function applyTransport(row,transports) {
  const name=carrierFor(row),flow=transports[name];
  if(!flow)return null;
  const receipt=receiptOf(row);
  receipt.source='carrier';receipt.owner=name;
  if(flow.enabled) {
    const {config,profile}=flow;
    // The customer link only goes out once a contact is due; a portal case opens without one.
    if(receipt.status==='missing' && row.documentRequest?.state==='draft' && (config.portal || config.channel!=='email')) {
      row.documentRequest.state='requested';row.issue='document_requested';
      addEvent(row,config.portal?'transport_portal_event':'transport_contact_event',`${name} · ${config.portal?profile.portalHost:profile.phone} · ${deliveryRef(row)}`);
    } else if(receipt.status==='missing' && row.documentRequest?.state==='draft' && config.contactAfterHours===0)createDocumentRequest(row,row.documentRequest.recipient);
    if(row.documentRequest?.state==='review' && signatureValid(receipt))reviewContribution(row,true);
  }
  const run=previewTransport(row,flow),handOff=run.trace.find(event=>event.key==='trEventEscalation');
  if(row.documentRequest?.state==='requested' && handOff)row.documentRequest.due=handOff.at.slice(0,10);
  flow.runs.unshift(run);
  row.transport={runId:run.id,status:run.status,attention:run.attention,carrier:name};
  return run;
}

const pending=row=>receiptOf(row)?.status==='missing' && row.documentRequest?.state==='requested';
export const pendingDeliveries=rows=>rows.filter(row=>receiptOf(row)?.status==='missing' && carrierFor(row));

// The live action a pending delivery offers: look in the portal, open the chat, or call.
export function nextAttempt(row,flow) {
  if(!flow?.enabled || !pending(row))return null;
  if(flow.config.portal)return 'portal';
  if(flow.config.channel==='whatsapp' && !row.transportCalls?.length)return 'whatsapp';
  return flow.config.call?'call':null;
}

export function missCall(row,flow) {
  const calls=row.transportCalls||=[];
  if(!pending(row) || !flow.enabled || !flow.config.call || calls.length>=followUps(flow.config).calls)return false;
  calls.push({at:atHours((calls.length+1)/2)}); // Placed now, half an hour apart.
  addEvent(row,'transport_missed_event',`${flow.profile.contact} · ${flow.profile.phone} · ${followUps(flow.config).reminders+calls.length}/${flow.config.escalateAfter}`);
  return true;
}

// Simulates evidence the agent obtained itself. Validation still runs before it is attached.
export function receiveFromCarrier(row,flow,via) {
  if(!flow.enabled || !pending(row) || !['portal','whatsapp','call'].includes(via))return false;
  const sent=submitContribution(row,{file:{name:`POD-${deliveryRef(row)}-signed.${via==='portal'?'pdf':'jpg'}`,size:245000},submitter:via==='portal'?'Anytrail':flow.profile.contact,delivered:row.documentRequest.deliveryDate});
  if(sent)Object.assign(receiptOf(row),{via,validation:{signature:true,delivery:true,reference:true}});
  return sent;
}
