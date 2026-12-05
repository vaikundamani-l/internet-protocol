'use strict';
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const elements=new Map(),listeners={},storage=new Map();
const el=k=>{if(!elements.has(k))elements.set(k,{innerHTML:'',textContent:'',value:'',hidden:false,dataset:{},setAttribute(){},addEventListener(){},classList:{toggle(){},remove(){},contains(){return false}}});return elements.get(k)};
const c={console,TextEncoder,Uint8Array,DataView,Date,Math,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},matchMedia:()=>({matches:true}),document:{querySelector:el,querySelectorAll:()=>[],documentElement:{},body:{classList:{toggle(){},remove(){},contains(){return false}}},addEventListener(k,f){(listeners[k]??=[]).push(f)}},window:{addEventListener(){},scrollTo(){}},location:{hash:'',protocol:'file:'},navigator:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},fetch:async()=>({ok:true,json:async()=>({checks:[]})})};vm.createContext(c);
for(const f of ['i18n','core-a','core-b','advanced','projects','services','masterclasses','models','engineering-models','precision-models','traces','academy','app'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),c,{filename:f});
const run=s=>vm.runInContext(s,c),{MODEL,Learning,APPLIED,pairedBootstrap,benchmarkStats}=run('({MODEL,Learning,APPLIED,pairedBootstrap,benchmarkStats})');
{const r=MODEL.encapsulation.compute({payload:48,ipv6:false,pathMtu:1500,ttl:64}),last=r.events.at(-1).state;assert.equal(r.events[0].state.DNS,'course.example → 203.0.113.80');assert.equal(r.events[1].state.TLSRecordOctets,70);assert.equal(r.events[2].state.TCPSegmentOctets,90);assert.equal(r.events[2].state.IPPacketOctets,110);assert.equal(r.events[3].state.frameOctetsThroughFCS,128);assert.equal(r.events[4].state.incomingEthernet,'02:00:00:00:01:10→02:00:00:00:01:01');assert.equal(r.events[4].state.outgoingEthernet,'02:00:00:00:02:01→02:00:00:00:02:80');assert.equal(r.events[4].state.TTL,'64→63');assert.equal(r.events[5].state.TLSAEAD,'VALID');assert.equal(r.events[6].state.TCP,'443→51514');assert.equal(last.HTTPStatus,200);assert.equal(last.delivered,true);}
{const r=MODEL.encapsulation.compute({payload:1400,ipv6:false,pathMtu:1280,ttl:64}),last=r.events.at(-1).state;assert.equal(last.failureGate,'PATH_MTU');assert.equal(last.IPPacketOctets,1462);assert.equal(last.ICMP,'ICMP Type 3 Code 4; next-hop MTU 1280');assert.equal(last.serverObserved,false);assert.equal(r.events.length,5);}
{const r=MODEL.encapsulation.compute({payload:48,ipv6:false,pathMtu:1500,ttl:1}),last=r.events.at(-1).state;assert.equal(last.failureGate,'FORWARDING_LIFETIME');assert.equal(last.TTL,'1→0');assert.equal(last.outgoingFrameCreated,false);}
{const r=MODEL.encapsulation.compute({payload:48,ipv6:true,pathMtu:1500,ttl:64});assert.equal(r.events[2].state.IPPacketOctets,130);assert.equal(r.events[3].state.EtherType,'0x86DD');assert.equal(r.events[4].state['Hop Limit'],'64→63');assert.equal(r.events[4].state.IPv4HeaderChecksum,'not present');}
for (const ipv6 of [false, true]) {
 const trace = MODEL.encapsulation.compute({payload:1400, ipv6, pathMtu:1280, ttl:1});
 const failure = trace.events.at(-1).state;
 assert.equal(failure.failureGate, 'FORWARDING_LIFETIME');
 assert.equal(failure.ICMP, ipv6 ? 'ICMPv6 Type 3 Code 0 Time Exceeded' : 'ICMP Type 11 Code 0 Time Exceeded');
 assert.equal(failure.serverObserved, false);
 assert.equal(failure.outgoingFrameCreated, false);
}
{
 const trace=MODEL.arp.compute({remote:true,cache:false,silent:false,conflict:false});
 assert.equal(trace.events[0].state.nextHopIPv4,'192.168.1.1');
 assert.equal(trace.events[1].state.OPER,1);
 assert.equal(trace.events[1].state.neighborState,'INCOMPLETE');
 const local=MODEL.arp.compute({remote:false,cache:false});
 assert.equal(local.nodes.length,3);
 assert.equal(local.nodes[local.events[2].from],'Destination host');
 assert.equal(local.events[2].from,local.events.at(-1).to);
 assert.equal(trace.events[1].state.THA,'00:00:00:00:00:00');
 assert.equal(trace.events[2].state.OPER,2);
 assert.equal(trace.events[3].state.IPv4,'192.168.1.20→203.0.113.8');
 assert.equal(trace.events[3].state.TCP,'51514→443');
 assert.equal(trace.events.at(-1).state.IPv4TTL,'64→63');
 assert.equal(trace.events.at(-1).state.ARPBroadcastForwarded,false);
}
{
 const trace=MODEL.arp.compute({remote:false,cache:true,silent:false,conflict:false});
 assert.equal(trace.events[0].state.nextHopIPv4,'192.168.1.42');
 assert.equal(trace.events[1].state.ARPFramesSent,0);
 assert.equal(trace.events.at(-1).state.nextHopIPv4,'192.168.1.42');
 assert.equal(trace.events.at(-1).state.delivered,true);
}
{
 const failure=MODEL.arp.compute({remote:true,cache:false,silent:true,conflict:false}).events.at(-1).state;
 assert.equal(failure.failureGate,'ARP_RESOLUTION');
 assert.equal(failure.neighborState,'FAILED');
 assert.equal(failure.IPv4PacketEmitted,false);
}
{
 const failure=MODEL.arp.compute({remote:true,cache:false,silent:false,conflict:true}).events.at(-1).state;
 assert.equal(failure.failureGate,'ARP_CONFLICT');
 assert.equal(failure.firstMAC,'02:00:00:00:01:01');
 assert.equal(failure.conflictingMAC,'02:00:00:00:01:99');
 assert.equal(failure.IPv4PacketEmitted,false);
}
{
 const trace=MODEL.vlan.compute({trunk:true,stp:true,isolation:false}),last=trace.events.at(-1).state;
 assert.equal(trace.events[0].state.S2RedundantRole,'alternate / discarding');
 assert.equal(trace.events[1].state.ToDS,1);
 assert.equal(trace.events[1].state.Address1_RA_BSSID,'02:00:00:00:aa:10');
 assert.equal(trace.events[2].state.TPID,'0x8100');
 assert.equal(trace.events[2].state.TCI,'0x000A');
 assert.equal(trace.events[2].state.VID,10);
 assert.equal(trace.events[3].state.accessEgressTagged,false);
 assert.equal(trace.events[3].state.IPv4TTL,'64→64');
 assert.equal(last.FromDS,1);
 assert.equal(last.Address3_SA,'02:00:00:00:10:80');
 assert.equal(last.TCP,'443→51514');
 assert.equal(last.delivered,true);
}
{
 const failure=MODEL.vlan.compute({trunk:false,stp:true,isolation:false}).events.at(-1).state;
 assert.equal(failure.failureGate,'TRUNK_VLAN_MEMBERSHIP');
 assert.equal(failure.linkCarrier,'UP');
 assert.equal(failure.S2Observed,false);
 assert.equal(failure.delivered,false);
}
{
 const failure=MODEL.vlan.compute({trunk:true,stp:true,isolation:true}).events.at(-1).state;
 assert.equal(failure.failureGate,'AP_CLIENT_ISOLATION');
 assert.equal(failure.frameReceivedByAP,true);
 assert.equal(failure.VLANFrameEmitted,false);
}
{
 const failure=MODEL.vlan.compute({trunk:true,stp:false,isolation:false}).events.at(-1).state;
 assert.equal(failure.failureGate,'L2_FORWARDING_LOOP');
 assert.equal(failure.EthernetHopLimit,'absent');
 assert.equal(failure.MACFlap,true);
 assert.equal(failure.delivered,false);
}
{
 const r=MODEL.ipv4.compute({scenario:'forward'}),last=r.events.at(-1).state;
 assert.equal(r.events[0].state.firstOctet,'0x45');
 assert.equal(r.events[0].state.headerOctets,20);
 assert.equal(r.events[0].state.TotalLength,1500);
 assert.equal(r.events[0].state.payloadOctets,1480);
 assert.equal(r.events[0].state.HeaderChecksum,'0xFE76');
 assert.equal(r.events[1].state.selectedRoute,'198.51.100.0/24 connected');
 assert.equal(r.events[1].state.nextHopARP,'198.51.100.80→02:00:00:00:02:80');
 assert.equal(r.events[2].state.TTL,'64→63');
 assert.equal(r.events[2].state.HeaderChecksum,'0xFE76→0xFF76');
 assert.equal(r.events[2].state.outgoingEthernet,'02:00:00:00:02:01→02:00:00:00:02:80');
 assert.equal(last.responseTCP,'443→51514');
 assert.equal(last.delivered,true);
}
{
 const failure=MODEL.ipv4.compute({scenario:'ttl'}).events.at(-1).state;
 assert.equal(failure.failureGate,'IPV4_TTL');
 assert.equal(failure.TTL,'1→0');
 assert.equal(failure.outgoingDataFrameCreated,false);
 assert.equal(failure.serverObserved,false);
}
{
 const failure=MODEL.ipv4.compute({scenario:'df'}).events.at(-1).state;
 assert.equal(failure.failureGate,'IPV4_DF_MTU');
 assert.equal(failure.ICMP,'Type 3 Code 4 Fragmentation Needed');
 assert.equal(failure.nextHopMTU,1500);
 assert.equal(failure.fragmentsEmitted,0);
}
{
 const r=MODEL.subnet.compute({scenario:'forward',cidr:'192.168.1.70/26'}),last=r.events.at(-1).state;
 assert.equal(r.events[0].state.network,'192.168.1.64/26');
 assert.equal(r.events[1].state.allocations[0].prefix,'10.24.8.0/26');
 assert.equal(r.events[1].state.allocations[1].prefix,'10.24.8.64/27');
 assert.equal(r.events[1].state.allocations[2].prefix,'10.24.8.96/28');
 assert.equal(r.events[1].state.overlap,false);
 assert.equal(r.events[2].state.selectedRoute,'10.24.8.64/27 connected VLAN20');
 assert.equal(r.events[2].state.nextHopARP,'10.24.8.70→02:00:00:00:20:70');
 assert.equal(r.events[3].state.TTL,'64→63');
 assert.equal(r.events[3].state.TCP,'51514→443');
 assert.equal(last.responseTCP,'443→51514');
 assert.equal(last.delivered,true);
}
{
 const failure=MODEL.subnet.compute({scenario:'overlap',cidr:'10.0.4.0/23'}).events.at(-1).state;
 assert.equal(failure.failureGate,'PREFIX_OVERLAP');
 assert.equal(failure.configurationPublished,false);
 assert.equal(failure.packetEmitted,false);
}
{
 const failure=MODEL.subnet.compute({scenario:'summary',cidr:'10.24.8.200/24'}).events.at(-1).state;
 assert.equal(failure.failureGate,'SUMMARY_HOLE_LOOP');
 assert.equal(failure.ICMP,'Type 11 Code 0 Time Exceeded');
 assert.equal(failure.serverObserved,false);
}
{
 const r=MODEL.subnet.compute({scenario:'p2p',cidr:'192.0.2.10/31'}),last=r.events.at(-1).state;
 assert.equal(r.events[1].state.endpointA,'192.0.2.10');
 assert.equal(r.events[1].state.endpointB,'192.0.2.11');
 assert.equal(r.events[1].state.directedBroadcast,'none');
 assert.equal(last.Protocol,89);
 assert.equal(last.delivered,true);
}
{
 const r=MODEL.ipv4.compute({scenario:'fragment'}),fragment=r.events[2].state,last=r.events.at(-1).state;
 assert.deepEqual(Array.from(fragment.fragments,x=>x.FragmentOffset),[0,185,370]);
 assert.deepEqual(Array.from(fragment.fragments,x=>x.TotalLength),[1500,1500,40]);
 assert.deepEqual(Array.from(fragment.fragments,x=>x.MF),[1,1,0]);
 assert.equal(fragment.Identification,'0x4A17');
 assert.equal(last.reassembledPayloadOctets,2980);
 assert.equal(last.transitRouterReassembled,false);
 assert.equal(last.delivered,true);
}
{
 const r=MODEL.ipv4.compute({scenario:'loopback'}),last=r.events.at(-1).state;
 assert.equal(r.events[0].state.ARPRequests,0);
 assert.equal(r.events[0].state.EthernetFramesEmitted,0);
 assert.equal(r.events[0].state.routerObserved,false);
 assert.equal(last.localListener,'127.0.0.1:8080 LISTEN');
 assert.equal(last.delivered,true);
}
{
 const trace=MODEL.queue.compute({rate:12,capacity:10,buffer:250,packet:1500,ecn:true});
 assert.equal(trace.events[2].state.queueBytes,125000);
 assert.equal(trace.events[2].state.queueDelayMs,100);
 assert.equal(trace.events[3].state.loadedRTTMs,120.16);
 assert.equal(trace.events[4].state.ECN,'ECT(0)→CE');
 assert.equal(trace.events[5].state.TCPFlags,'ACK,ECE');
 assert.equal(trace.events[5].state.senderResponse,'CWR');
 assert.equal(trace.events.at(-1).state.queueAfterBytes,0);
 assert.equal(trace.events.at(-1).state.delivered,true);
}
{
 const trace=MODEL.queue.compute({rate:12,capacity:10,buffer:250,packet:1500,ecn:false});
 const failure=trace.events.at(-1).state;
 assert.equal(failure.failureGate,'DROP_TAIL_OVERFLOW');
 assert.equal(failure.droppedBytes,25000);
 assert.equal(failure.droppedPackets,17);
 assert.equal(failure.queueBytes,256000);
 assert.equal(failure.retransmissionRequired,true);
}
{
 const trace=MODEL.queue.compute({rate:8,capacity:10,buffer:250,packet:1500,ecn:true});
 assert.equal(trace.events.at(-1).state.congestionSignal,'NONE');
 assert.equal(trace.events.at(-1).state.loadedRTTMs,20.16);
}
{
 const trace=MODEL.switch.compute({known:false,different:false,move:false,loop:false});
 assert.equal(trace.events[0].state.sourceMAC,'02:00:00:00:00:0a');
 assert.equal(trace.events[0].state.destinationMAC,'02:00:00:00:00:0b');
 assert.equal(trace.events[0].state.EtherType,'0x0800 IPv4');
 assert.equal(trace.events[1].state.FDBKey,'02:00:00:00:00:0a, VLAN 10');
 assert.deepEqual(Array.from(trace.events[2].state.egressPorts),[2,3]);
 assert.equal(trace.events[2].state.port3Receiver,'FILTER');
 assert.equal(trace.events[3].state.replyFlooded,false);
 assert.equal(trace.events.at(-1).state.IPv4TTL,'64→64');
 assert.equal(trace.events.at(-1).state.delivered,true);
}
{
 const trace=MODEL.switch.compute({known:true,different:false,move:false,loop:false});
 assert.equal(trace.events[2].state.lookup,'HIT');
 assert.deepEqual(Array.from(trace.events[2].state.egressPorts),[2]);
 assert.equal(trace.events[2].state.port3Copy,false);
 assert.equal(trace.events.at(-1).state.delivered,true);
}
{
 const trace=MODEL.switch.compute({known:true,different:true,move:false,loop:false});
 const failure=trace.events.at(-1).state;
 assert.equal(trace.events[2].state.lookup,'MISS');
 assert.equal(trace.events[2].state.otherEntry,'02:00:00:00:00:0b, VLAN 20→port 2');
 assert.equal(failure.failureGate,'VLAN_FORWARDING_DOMAIN');
 assert.equal(failure.port2Copy,false);
}
{
 const trace=MODEL.switch.compute({known:true,different:false,move:true,loop:false});
 assert.equal(trace.nodes[3],'Host B / port 3');
 assert.equal(trace.events[2].state.FDBMove,'port 2→port 3');
 assert.equal(trace.events.at(-1).state.egressPort,3);
 assert.equal(trace.events.at(-1).state.MACRewritten,false);
 assert.equal(trace.events.at(-1).state.delivered,true);
}
{
 const trace=MODEL.switch.compute({known:false,different:false,move:false,loop:true});
 assert.deepEqual(Array.from(trace.nodes).slice(2),['Loop path / port 2','Loop return / port 3']);
 const failure=trace.events.at(-1).state;
 assert.equal(trace.events[0].state.EtherType,'0x0806 ARP');
 assert.deepEqual(Array.from(trace.events[2].state.egressPorts),[2,3]);
 assert.equal(trace.events[3].state.FDBMove,'port 1→port 3');
 assert.equal(failure.failureGate,'L2_FORWARDING_LOOP');
 assert.equal(failure.EthernetHopLimit,'absent');
 assert.equal(failure.FDBStable,false);
}
assert.equal(pairedBootstrap([2,3,4,5,6],[1,2,3,4,5]).low,1);assert.equal(pairedBootstrap([2,3,4,5,6],[1,2,3,4,5]).high,1);assert.throws(()=>pairedBootstrap([1],[2]));
assert.equal(benchmarkStats([1,9],1000000).aggregateMbps,1.6);
for(const loss of [true,false])for(const quic of [true,false]){const r=MODEL.quic.compute({loss,quic});assert.equal(r.events.some(e=>e.title.en==='Recovery completes'),loss);assert.equal(r.events[2].state.B,loss&&!quic?'BLOCKED':'DELIVERED');if(!loss)assert(!r.events.at(-1).detail.en.includes('retransmitted'));}
for(const lost of ['0','1','2','3'])for(const window of [500,1000,1500]){const r=MODEL['tcp-loss'].compute({lost,window});assert.equal(r.events.at(-1).state.ack,2500);assert(r.events.every((event,i)=>i===0||event.state.timeMs>=r.events[i-1].state.timeMs));const i=r.events.findIndex(e=>e.title.en.includes('lost before arrival'));if(i>=0)assert(!r.events[i+1].title.en.startsWith('ACK'));}
{const r=MODEL['tcp-loss'].compute({lost:'2',window:1500}),last=r.events.at(-1).state;assert.equal(r.events[0].state.TCP,'49163→443');assert.equal(r.events[0].state.flags,'SYN → SYN,ACK → ACK');assert.equal(r.events[0].state.clientISN,999);assert.equal(r.events[1].state.EthernetBefore,'02:00:00:00:01:20→02:00:00:00:01:01');assert.equal(r.events[1].state.EthernetAfter,'02:00:00:00:02:01→02:00:00:00:02:80');assert.equal(r.events[1].state.IPv4TTL,'64→63');assert.equal(r.events[5].state.SEQ,2000);assert.deepEqual(Array.from(r.events[6].state.SACK),['[2000,2500)']);assert.equal(r.events[6].state.duplicateACKs,1);assert.equal(r.events[7].state.recoveryTrigger,'RTO fallback');assert.equal(r.events[7].state.RTOms,1000);assert.equal(r.events[7].state.duplicateACKs,1);assert.equal(r.events[8].state.retransmitted,true);assert.equal(last.ACK,2500);assert.equal(last.ack,2500);}
{const r=MODEL['tcp-loss'].compute({lost:'2',window:500});assert.equal(r.events[5].state.accepted,false);assert.equal(r.events[5].drop,true);assert.deepEqual(Array.from(r.events[6].state.SACK),[]);assert.equal(r.events.at(-1).state.ACK,2500);}
assert(Math.abs(MODEL.cubic.compute({wmax:100,seconds:1}).events[0].state.target-70)<1e-9);
assert.equal(MODEL.bbr.compute({bandwidth:100,rtt:40,gain:125}).events[0].state.estimatedBDPBytes,500000);
assert.equal(MODEL['flow-control'].compute({cwnd:8000,rwnd:6000,flight:4500}).events.at(-1).state.newDataBudget,1500);
assert.equal(MODEL['flow-control'].compute({cwnd:8000,rwnd:0,flight:0}).events.at(-1).state.newDataBudget,0);
for(const join of [true,false])for(const route of [true,false])for(const rpf of [true,false]){const r=MODEL.multicast.compute({join,route,rpf,ssm:true}),delivered=join&&route&&rpf;assert.equal(r.events.at(-1).state.delivered,delivered);assert.equal(r.metrics[0][1],'(192.0.2.10, 232.1.1.1)');if(!rpf&&join&&route)assert(r.events.some(e=>e.state.RPF==='FAIL'&&e.drop));}
assert.equal(MODEL.multicast.compute({join:true,route:true,rpf:true,ssm:false}).metrics[0][1],'(*, 239.1.1.1)');
for(const route of [true,false])for(const tagged of [true,false])for(const outer6 of [true,false])for(const underlay of [1500,1600]){const r=MODEL.vxlan.compute({inner:1500,underlay,outer6,tagged,route}),required=1500+14+(tagged?4:0)+8+8+(outer6?40:20),last=r.events.at(-1),fit=required<=underlay;assert.equal(+r.metrics[0][1],required);assert.equal(r.events[0].state.EVPNRouteType,2);assert.equal(r.events[0].from,3);assert.equal(r.events[0].to,1);if(!route){assert.equal(r.events[0].state.imported,false);assert.equal(last.state.failureGate,'EVPN_RT_IMPORT');assert.equal(last.state.UDP4789Observed,false);assert.equal(last.drop,true);assert.equal(r.events.length,2);}else if(!fit){assert.equal(last.state.failureGate,'UNDERLAY_MTU');assert.equal(last.state.requiredMTU,required);assert.equal(last.drop,true);}else{assert.equal(last.state.delivered,true);assert.equal(last.state.innerDestinationMAC,'02:00:00:00:02:14');assert.equal(last.from,3);assert.equal(last.to,3);assert.equal(r.events[1].state.UDP,'55001→4789');assert.equal(r.events[1].state.outerIP,outer6?'2001:db8:100::11→2001:db8:100::12':'192.0.2.11→192.0.2.12');assert.equal(r.events[2].state.outerTTL,63);}}
for(const health of [true,false])for(const route of [true,false])for(const frontend of [true,false])for(const backend of [true,false])for(const returnAcl of [true,false]){const r=MODEL.vpc.compute({health,route,frontend,backend,returnAcl}),last=r.events.at(-1);assert.equal(r.events[0].state.flow,'10.0.1.10:32000→10.0.2.7:8080');if(!health){assert.equal(last.state.failureGate,'TARGET_HEALTH');assert.equal(last.state.documentedFailOpenRisk,true);assert.equal(r.events.length,2);}else if(!route){assert.equal(last.state.failureGate,'FRONT_ROUTE_OR_LISTENER');assert.equal(last.state.SYNACKObserved,false);}else if(!frontend){assert.equal(last.state.failureGate,'FRONT_POLICY');assert.equal(last.state.backendConnectionOpened,false);}else if(!backend){assert.equal(last.state.failureGate,'BACKEND_ROUTE_POLICY_OR_LISTENER');assert.equal(last.state.targetHealthySample,true);}else if(!returnAcl){assert.equal(last.state.failureGate,'STATELESS_RETURN_ACL');assert.equal(JSON.stringify(last.state.requiredDestinations),'[41000,53000]');assert.equal(last.state.SecurityGroupStateful,true);}else{assert.equal(last.state.delivered,true);assert.equal(last.state.backendReply,'10.0.2.7:8080→10.0.1.10:41000');assert.equal(last.state.frontReply,'203.0.113.10:443→198.51.100.20:53000');assert.equal(r.events[1].state.layer2Rewritten,true);assert.equal(r.events[2].state.server_name,'api.example.test');assert.equal(r.events[3].state.newTCPConnection,true);}}
for(const dns of [true,false])for(const ready of [true,false])for(const egress of [true,false])for(const ingress of [true,false])for(const underlay of [1499,1500]){const r=MODEL.kubernetes.compute({dns,ready,egress,ingress,underlay}),last=r.events.at(-1);if(!dns){assert.equal(last.state.failureGate,'DNS_POLICY');assert.equal(last.state.serviceSynSent,false);assert.equal(r.events.length,1);}else{assert.equal(r.events[0].state.tuple,'10.244.1.8:53000→10.96.0.10:53');assert.equal(r.events[0].state.answer,'10.96.0.25');if(!ready){assert.equal(last.state.failureGate,'NO_READY_ENDPOINT');assert.equal(last.state.readyEndpoints,0);}else{assert.equal(r.events[1].state.originalTuple,'10.244.1.8:51000→10.96.0.25:80');assert.equal(r.events[1].state.translatedTuple,'10.244.1.8:51000→10.244.2.17:8080');if(!egress)assert.equal(last.state.failureGate,'SOURCE_EGRESS_POLICY');else if(!ingress)assert.equal(last.state.failureGate,'DESTINATION_INGRESS_POLICY');else if(underlay<1500){assert.equal(last.state.failureGate,'OVERLAY_MTU');assert.equal(last.state.requiredMTU,1500);assert.equal(last.state.outerFlags,'DF=1');assert.match(last.state.ICMP,/Type 3 Code 4/);}else{assert.equal(last.state.delivered,true);assert.equal(r.nodes[2],'Underlay router');assert.equal(r.events[3].state.evaluationOrder,'implementation-dependent');assert.equal(r.events[4].state.VNI,4096);assert.equal(r.events[4].state.outerIP,'192.0.2.11→192.0.2.12');assert.equal(r.events[4].state.outerFlags,'DF=1');assert.equal(r.events[5].from,2);assert.equal(r.events[5].to,3);assert.equal(r.events[5].state.outerTTL,63);assert.equal(r.events[6].state.deliveredTuple,'10.244.1.8:51000→10.244.2.17:8080');assert.equal(r.events[7].state.reverseOuterIP,'192.0.2.12→192.0.2.11');assert.equal(r.events[8].state.outerTTL,63);assert.equal(last.state.backendReply,'10.244.2.17:8080→10.244.1.8:51000');assert.equal(last.state.clientConversation,'10.96.0.25:80→10.244.1.8:51000');assert.equal(last.state.reverseNAT,true);}}}}
for(const era of ['1969','1974','1983','1990'])for(const failure of [false,true]){const r=MODEL.history.compute({era,failure}),last=r.events.at(-1).state;assert.equal(r.nodes.length,4);assert.equal(r.events.length,3);assert(/[஀-௿]/.test(r.events[0].detail.ta));assert.equal(r.metrics[0][1],era);assert.equal(r.metrics[1][1],failure?'YES':'NO');if(failure){assert(last.failureGate);assert.equal(r.metrics[2][1],'STOPPED');assert.equal(r.events.at(-1).drop,true);}else{assert.equal(r.metrics[2][1],'DELIVERED');assert.equal(last.failureGate,undefined);}}
{const r=MODEL.history.compute({era:'1969',failure:false});assert.equal(r.events[0].state.serializationMs,12);assert.equal(r.events.at(-1).state.completionMs,24);}
{const r=MODEL.history.compute({era:'1974',failure:false});assert.equal(r.events[1].state.commonDestination,'network B / host 4');assert.equal(r.events.at(-1).state.endToEndDelivered,true);assert.match(r.limit.en,/not claimed to be the later IPv4 wire format/);}
{const r=MODEL.history.compute({era:'1983',failure:false});assert.equal(r.events[0].state.directInteroperability,false);assert.equal(r.events.at(-1).state.serviceDelivered,true);}
{const r=MODEL.history.compute({era:'1990',failure:true});assert.equal(r.events.at(-1).state.HTTPStatus,503);assert.equal(r.events.at(-1).state.InternetDown,false);}
for(const handover of [true,false]){const r=MODEL['mobile-paths'].compute({path:'mobile',handover,queue:0,window:256,fragmentLoss:false,ackLost:false}),last=r.events.at(-1);assert.equal(r.events[0].state.tuple,'10.20.0.8:52000→198.51.100.40:443');assert.equal(r.events[0].state.DCID,'7a31c0de');if(handover){assert.equal(last.state.delivered,true);assert.equal(last.state.applicationReset,false);assert.equal(r.events[1].state.addressChanged,false);assert.deepEqual(Array.from(r.events[2].state.lostPacketNumbers),[1201,1202,1203]);}else{assert.equal(last.state.failureGate,'HANDOVER_USER_PLANE');assert.equal(last.drop,true);}}
for(const queue of [0,200])for(const window of [256,2048]){const r=MODEL['mobile-paths'].compute({path:'geo',handover:true,queue,window,fragmentLoss:false,ackLost:false}),last=r.events.at(-1),expectedRTT=4*35786/299792*1000+queue,expectedBDP=Math.round(20000000*expectedRTT/1000/8);assert(Math.abs(r.events[1].state.observedTeachingRTTMs-expectedRTT)<0.01);assert.equal(last.state.BDPBytes,expectedBDP);assert.equal(last.state.flightCapBytes,window*1024);assert.equal(last.state.delivered,true);if(window===256){assert.equal(last.state.failureGate,'FLIGHT_CAP');assert.equal(last.state.degraded,true);}else{assert.equal(last.state.failureGate,null);assert.equal(last.state.rateCeilingMbps,20);}}
for(const fragmentLoss of [true,false])for(const ackLost of [true,false]){const r=MODEL['mobile-paths'].compute({path:'iot',handover:true,queue:0,window:256,fragmentLoss,ackLost}),last=r.events.at(-1);assert.equal(r.events[0].state.MessageID,'0x7d34');assert.equal(r.events[0].state.Token,'a1b2');assert.deepEqual(Array.from(r.events[1].state.fragmentPayloadBytes),[72,72,72,4]);assert.deepEqual(Array.from(r.events[1].state.offsetUnits8),[0,9,18,27]);if(fragmentLoss){assert.equal(last.state.failureGate,'FRAGMENT_REASSEMBLY');assert.equal(last.state.UDPDelivered,false);assert.equal(last.state.ACKSent,false);}else{assert.equal(last.state.delivered,true);assert.equal(last.state.sideEffectCount,1);assert.equal(last.state.MessageID,'0x7d34');if(ackLost){assert.equal(last.state.duplicateDetected,true);assert(r.events.some(e=>e.drop&&e.state.ACKDelivered===false));}else assert.equal(r.events.length,4);}}
for(const identity of [true,false])for(const conflict of [true,false])for(const nextHop of [true,false])for(const confirm of [true,false]){const r=MODEL.automation.compute({journey:'change',identity,conflict,nextHop,confirm,counterReset:false,dbWait:400}),last=r.events.at(-1);if(!identity){assert.equal(last.state.failureGate,'TARGET_IDENTITY');assert.equal(last.state.writeSent,false);assert.equal(r.events.length,1);}else if(conflict){assert.equal(last.state.failureGate,'REVISION_CONFLICT');assert.equal(last.state.observedRevision,43);assert.equal(last.state.writeSent,false);assert.equal(r.events.length,2);}else{assert.equal(r.events[1].state.diff.prefix,'203.0.113.0/24');assert.equal(r.events[2].state.confirmTimeoutSeconds,60);if(!nextHop){assert.equal(last.state.failureGate,'NEXT_HOP_RESOLUTION');assert.equal(last.state.rollback,true);assert.equal(last.state.restoredRevision,41);assert.equal(last.state.TCP_SYN_Sent,false);}else{assert.equal(r.events[3].state.routeActive,true);assert.equal(r.events[4].state.flow,'198.51.100.20:53000→203.0.113.10:443');assert.equal(r.events[4].state.IPv4TTL,'64→63');assert.equal(r.events[5].state.HTTPStatus,200);if(!confirm){assert.equal(last.state.failureGate,'CONFIRM_TIMEOUT');assert.equal(last.state.rollback,true);assert.equal(last.state.restoredRevision,41);}else{assert.equal(last.state.finalRevision,42);assert.equal(last.state.confirmationSent,true);assert.equal(last.state.delivered,true);}}}}
for(const counterReset of [true,false])for(const dbWait of [100,400]){const r=MODEL.automation.compute({journey:'telemetry',identity:true,conflict:false,nextHop:true,confirm:true,counterReset,dbWait}),last=r.events.at(-1);assert.equal(r.events[0].state.ifHCOutOctets,1000000);if(counterReset){assert.equal(last.state.failureGate,'COUNTER_DISCONTINUITY');assert.equal(last.state.rateAvailable,false);assert.equal(r.events.length,2);}else{assert.equal(r.events[1].state.rateMbps,3);assert.equal(r.events[2].state.TraceID,'4bf92f3577b34da6a3ce929d0e0e4736');assert.equal(r.events[2].state.databaseMs,dbWait);assert.equal(last.state.delivered,true);assert.equal(last.state.failureGate,dbWait>=200?'APPLICATION_DEPENDENCY':null);}}
for(const chunk of [1,3,9]){const r=MODEL['framed-chat'].compute({scenario:'fragmented',chunk}),last=r.events.at(-1),ready=r.events.filter(e=>e.state.messageReady);assert.equal(last.state.delivered,true);assert.equal(last.state.independentConnection,true);assert.equal(last.state.TCP,'127.0.0.1:9049→127.0.0.1:51002');assert.equal(last.state.headerHex,'00 00 00 05');assert.equal(last.state.payloadHex,'48 45 4c 4c 4f');assert.equal(ready.length,1);assert.equal(ready[0].state.message,'HELLO');assert.equal(+r.metrics[2][1],Math.ceil(9/chunk));}
{const r=MODEL['framed-chat'].compute({scenario:'coalesced',chunk:3}),last=r.events.at(-1);assert.equal(r.events[1].state.firstMessage,'Hi');assert.equal(r.events[1].state.bufferRemaining,7);assert.equal(r.events[2].state.secondMessage,'Bye');assert.equal(r.events[2].state.bufferRemaining,0);assert.deepEqual(Array.from(last.state.messages),['Hi','Bye']);assert.equal(last.state.delivered,true);assert.equal(last.state.independentConnection,true);}
{const last=MODEL['framed-chat'].compute({scenario:'oversize',chunk:3}).events.at(-1).state;assert.equal(last.failureGate,'OVERSIZE_LENGTH');assert.equal(last.payloadReadAttempted,false);assert.equal(last.forwardedToB,false);}
{const last=MODEL['framed-chat'].compute({scenario:'eof',chunk:3}).events.at(-1).state;assert.equal(last.failureGate,'INCOMPLETE_FRAME_EOF');assert.equal(last.recvResult,"b''");assert.equal(last.declaredLength,5);assert.equal(last.payloadBytes,3);}
{const last=MODEL['framed-chat'].compute({scenario:'slow',chunk:3}).events.at(-1).state;assert.equal(last.failureGate,'FRAME_DEADLINE');assert.equal(last.headerBytes,3);assert.equal(last.deadlineExpired,true);assert.equal(last.forwardedToB,false);}
{const r=MODEL['java-transfer'].compute({scenario:'upload'}),last=r.events.at(-1).state;assert.equal(r.nodes[0],'Java client :ephemeral');assert.equal(r.events[0].state.TCP,'127.0.0.1:ephemeral→127.0.0.1:9050');assert.equal(r.events[0].state.sourcePort,'OS-assigned ephemeral');assert.equal(r.events[0].state.operation,'0x02 FILE');assert.equal(r.events[0].state.lengthHex,'00 01 00 00');assert.equal(r.events[0].state.requestBytes,65541);assert.equal(r.events[2].state.openOption,'CREATE_NEW');assert.equal(r.events[3].state.responseLengthHex,'00 00 00 40');assert.equal(r.events[3].state.responseBytes,68);assert.equal(last.digestMatch,true);assert.equal(last.byteEquality,true);assert.equal(last.delivered,true);assert.match(r.limit.en,/timestamps are explanatory/);}
{const r=MODEL['java-transfer'].compute({scenario:'echo'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.declaredLength,25);assert.equal(r.events[0].state.requestBytes,30);assert.equal(last.responseBytes,29);assert.equal(last.decodedText,'வணக்கம் TCP');assert.equal(last.byteEquality,true);}
for(const [scenario,gate] of [['oversize','LENGTH_BOUND'],['truncated','INCOMPLETE_FRAME_EOF'],['conflict','DESTINATION_EXISTS'],['slow','FRAME_DEADLINE']]){const r=MODEL['java-transfer'].compute({scenario}),last=r.events.at(-1).state;assert.equal(last.failureGate,gate);assert.equal(last.delivered,false);assert.equal(last.responseSent,false);if(scenario==='oversize')assert.equal(last.payloadAllocated,false);if(scenario==='truncated')assert.equal(last.fileCreated,false);if(scenario==='conflict')assert.equal(last.existingFilePreserved,true);if(scenario==='slow')assert.equal(last.deadlineExpired,true);}
{const r=MODEL['resumable-share'].compute({scenario:'resume'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.TCP,'127.0.0.1:ephemeral→127.0.0.1:9051');assert.equal(r.events[0].state.Authorization,'Bearer <redacted>');assert.equal(r.events[0].state.ContentLength,94);assert.equal(r.events[2].state.partSize,65536);assert.deepEqual(Array.from(r.events[3].state.requestedOffsets),[65536,131072,196608]);assert.deepEqual(Array.from(r.events[3].state.chunkSizes),[65536,65536,3392]);assert.equal(last.operation,'os.link create-if-absent');assert.equal(last.byteEquality,true);assert.equal(last.delivered,true);assert.match(r.limit.en,/authenticated encrypted tunnel/);}
{const last=MODEL['resumable-share'].compute({scenario:'token'}).events.at(-1).state;assert.equal(last.HTTPStatus,401);assert.equal(last.WWWAuthenticate,'Bearer realm="share"');assert.equal(last.metadataDisclosed,false);assert.equal(last.failureGate,'AUTHORIZATION');}
{const last=MODEL['resumable-share'].compute({scenario:'prefix'}).events.at(-1).state;assert.equal(last.HTTPStatus,409);assert.equal(last.partSizeBefore,65536);assert.equal(last.partSizeAfter,65536);assert.equal(last.bytesAppended,0);assert.equal(last.failureGate,'PREFIX_CONFLICT');}
{const last=MODEL['resumable-share'].compute({scenario:'identity'}).events.at(-1).state;assert.equal(last.chunkRequestSent,false);assert.equal(last.partPreserved,true);assert.equal(last.failureGate,'SOURCE_IDENTITY');}
{const last=MODEL['resumable-share'].compute({scenario:'chunk'}).events.at(-1).state;assert.equal(last.bytesAppended,0);assert.equal(last.partSizeAfter,65536);assert.equal(last.failureGate,'CHUNK_DIGEST');}
{const last=MODEL['resumable-share'].compute({scenario:'publish'}).events.at(-1).state;assert.equal(last.existingFinalPreserved,true);assert.equal(last.partPreserved,true);assert.equal(last.sidecarPreserved,true);assert.equal(last.failureGate,'FINAL_EXISTS');}
{const r=MODEL['diagnostic-cli'].compute({scenario:'success'}),last=r.events.at(-1).state;assert.deepEqual(Array.from(r.events[0].state.addresses),['127.0.0.1:8052']);assert.equal(r.events[0].state.resolverBoundedBySocketTimeout,false);assert.equal(r.events[1].state.TCP,'127.0.0.1:49170→127.0.0.1:8052');assert.equal(r.events[1].state.sourcePort,'OS-assigned ephemeral');assert.equal(r.events[2].state.requestLine,'HEAD / HTTP/1.0');assert.equal(r.events[2].state.Host,'127.0.0.1:8052');assert.equal(last.HTTPVersion,'1.0');assert.equal(last.statusCode,200);assert.equal(last.statusCodeInRange,true);assert.equal(last.exitCode,0);assert.equal(last.delivered,true);assert.match(r.limit.en,/not RFC 8305 Happy Eyeballs/);}
{const r=MODEL['diagnostic-cli'].compute({scenario:'refused'}),last=r.events.at(-1).state;assert.equal(r.events[1].state.flags,'SYN');assert.equal(last.flags,'RST,ACK');assert.equal(last.error,'ConnectionRefusedError');assert.equal(last.HTTPProbeStarted,false);assert.equal(last.failureGate,'TCP_REFUSED');assert.equal(last.exitCode,1);}
{const last=MODEL['diagnostic-cli'].compute({scenario:'timeout'}).events.at(-1).state;assert.equal(last.error,'TimeoutError');assert.equal(last.rootCauseProven,false);assert.equal(last.failureGate,'TCP_TIMEOUT');assert.equal(last.exitCode,1);}
{const r=MODEL['diagnostic-cli'].compute({scenario:'http-timeout'}),last=r.events.at(-1).state;assert.equal(r.events[1].state.TCP,'192.0.2.10:49170→192.0.2.52:8052');assert.equal(r.events[2].state.terminator,'CRLF CRLF');assert.equal(last.TCPConnected,true);assert.equal(last.statusLineComplete,false);assert.equal(last.failureGate,'HTTP_TIMEOUT');}
{const last=MODEL['diagnostic-cli'].compute({scenario:'malformed'}).events.at(-1).state;assert.equal(last.receivedHex,'48 45 4c 4c 4f 0d 0a');assert.equal(last.validHTTPStatus,false);assert.equal(last.failureGate,'HTTP_STATUS_GRAMMAR');}
{const r=MODEL['diagnostic-cli'].compute({scenario:'mixed'}),last=r.events.at(-1).state;assert.deepEqual(Array.from(r.events[0].state.addresses),['[2001:db8::52]:8052','192.0.2.52:8052']);assert.equal(r.events[1].state.family,'AF_INET6');assert.equal(r.events[1].state.error,'TimeoutError');assert.equal(r.events[2].state.family,'AF_INET');assert.equal(last.statusCode,503);assert.equal(last.IPv6Outcome,'TimeoutError');assert.equal(last.exitCode,0);assert.equal(last.delivered,true);}
for(const php of [true,false])for(const imported of [true,false]){const r=MODEL.mpls.compute({transport:16000,vpn:24000,php,imported});assert.equal(r.events.at(-1).state.delivered,imported);assert.equal(r.events[0].state.addedBytes,8);assert.equal(r.events[2].state.wireLabel3,false);assert.equal(JSON.stringify(r.events[0].state.stack),'[{"label":16000,"S":0},{"label":24000,"S":1}]');assert.equal(JSON.stringify(r.events[2].state.stackAtPE2),php?'[24000]':'[16050,24000]');}
for(const cache of [true,false])for(const missing of [true,false])for(const signed of [true,false])for(const chain of [true,false])for(const doh of [true,false]){const r=MODEL.dns.compute({cache,missing,signed,chain,doh}),bogus=signed&&!chain,last=r.events.at(-1).state;assert.equal(last.DNSSEC,bogus?'BOGUS':signed?'SECURE':'INSECURE');assert.equal(last.delivered,!bogus);assert.equal(last.rcode,bogus?'SERVFAIL':missing?'NXDOMAIN':'NOERROR');assert.equal(r.events[0].state.destinationPort,doh?443:53);assert.equal(r.events.some(e=>e.state&&e.state.glueA==='192.0.2.53'),!cache||bogus);if(cache&&!bogus)assert.equal(last.upstreamQueries,0);if(missing&&!bogus)assert.equal(last.negativeTTL,cache?undefined:300);}
for(const preflight of [true,false])for(const origin of [true,false])for(const credentials of [true,false])for(const session of [true,false]){const r=MODEL.services.compute({journey:'cors',preflight,origin,credentials,session}),last=r.events.at(-1).state;if(!preflight||!origin){assert.equal(last.failureGate,preflight?'ORIGIN':'PREFLIGHT');assert.equal(last.actualSent,false);assert.equal(r.events.length,2);}else{assert.equal(last.actualSent,true);assert.equal(last.scriptReadable,credentials);assert.equal(last.delivered,session&&credentials);}}
{const r=MODEL.firewall.compute({scenario:'http'}),last=r.events.at(-1).state;assert.equal(r.nodes.length,4);assert.equal(r.events[0].state.IPv4,'10.253.1.1→10.253.3.2');assert.equal(r.events[0].state.TCP,'49153→8053');assert.equal(r.events[1].state.TTL,'64→63');assert.equal(r.events[1].state.hook,'forward');assert.equal(r.events[2].state.TTL,'63→62');assert.equal(r.events[4].state.ctState,'established');assert.equal(last.HTTPStatus,'HTTP/1.0 200 OK');assert.equal(last.NAT,false);assert.equal(last.delivered,true);}
{const last=MODEL.firewall.compute({scenario:'icmp'}).events.at(-1).state;assert.equal(last.failureGate,'R1_FORWARD_POLICY');assert.equal(last.dropCounterDelta,1);assert.equal(last.R2Observed,false);assert.equal(last.delivered,false);}
{const r=MODEL.firewall.compute({scenario:'return'}),last=r.events.at(-1).state;assert.equal(r.events[3].state.flags,'SYN,ACK');assert.equal(last.failureGate,'R2_RETURN_ROUTE');assert.equal(last.route,'NO ROUTE');assert.equal(last.conntrackStatus,'UNREPLIED');assert.equal(last.HTTPBytesSent,0);assert.equal(last.delivered,false);}
for(const batch of [1024,65536]){const r=MODEL.research.compute({scenario:'valid',batch}),last=r.events.at(-1).state,record=r.events[5].state;assert.equal(r.events[1].state.TCP,'127.0.0.1:49154→127.0.0.1:43821');assert.equal(r.events[1].state.EthernetFrame,false);assert.equal(r.events[2].state.applicationWaits,262144/batch);assert.equal(r.events[2].state.PSHBoundaryGuaranteed,false);assert.equal(r.events[3].state.Layer2Rewrite,false);assert.equal(r.events[4].state.byteEquality,true);assert.equal(record.batch,batch);assert.equal(record.usefulBytesCountedOnce,true);assert.equal(last.RFC2544Implemented,false);assert.equal(last.delivered,true);}
{const r=MODEL.research.compute({scenario:'corrupt',batch:65536}),last=r.events.at(-1).state;assert.equal(r.events[4].state.failureGate,'ECHO_INTEGRITY');assert.equal(r.events[4].state.MB_sRecorded,false);assert.equal(last.partialRunPreserved,true);assert.equal(last.summaryEligible,false);}
{const r=MODEL.research.compute({scenario:'order',batch:65536}),last=r.events.at(-1).state;assert.equal(r.events[0].state.smallOrder,'0,0,0,0,0,0,0,0,0,0');assert.equal(r.events[1].state.failureGate,'ORDER_CONFOUNDING');assert.equal(r.events[1].state.claimValid,false);assert.equal(last.replacementRequired,true);}
for(const origin of [true,false])for(const session of [true,false])for(const masked of [true,false])for(const authorized of [true,false]){const r=MODEL.services.compute({journey:'websocket',origin,session,masked,authorized}),last=r.events.at(-1).state,delivered=origin&&session&&masked&&authorized;assert.equal(last.delivered,delivered);if(!origin||!session)assert.equal(last.upgraded,false);else if(!masked)assert.equal(last.closeCode,1002);else if(!authorized)assert.equal(last.closeCode,1008);else{assert.equal(r.events[1].state.SecWebSocketAccept,'s3pPLMBiTxaQ9kYGzzhZRbK+xOo=');assert.equal(r.events[2].state.wirePayload,'7f 93');}}
{const r=MODEL.rtc.compute({direct:true,relay:true}),last=r.events.at(-1).state;assert.equal(r.events[0].state.signaling,'WSS');assert.equal(r.events[0].state.mediaPathEstablished,false);assert.equal(r.events[1].state.AServerReflexive,'198.51.100.10:62000');assert.equal(r.events[2].state.postNATTuple,'198.51.100.10:62000→203.0.113.20:62002');assert.equal(r.events[2].state.IPv4TTL,'64→62');assert.equal(r.events[3].state.selectedCandidateType,'srflx↔srflx');assert.equal(r.events[3].state.USE_CANDIDATE,true);assert.equal(last.path,'DIRECT');assert.equal(last.DTLSFingerprintVerified,true);assert.equal(last.delivered,true);}
{const r=MODEL.rtc.compute({direct:false,relay:true}),last=r.events.at(-1).state;assert.equal(r.events[3].state.failureGate,'DIRECT_ICE_CHECKS');assert.equal(r.events[4].state.firstAllocateStatus,401);assert.equal(r.events[4].state.XORRelayedAddress,'192.0.2.60:55000');assert.equal(r.events[5].state.selectedCandidateType,'relay↔srflx');assert.equal(r.events[5].state.refreshRequired,true);assert.equal(last.path,'RELAY');assert.equal(last.TURNSeesPlaintext,false);assert.equal(last.delivered,true);}
{const r=MODEL.rtc.compute({direct:false,relay:false}),last=r.events.at(-1).state;assert.equal(last.failureGate,'NO_VALID_ICE_PAIR');assert.equal(last.selectedPair,null);assert.equal(last.DTLSStarted,false);assert.equal(last.delivered,false);assert.equal(r.events.length,5);}
for(const mode of ['full','resume'])for(const valid of [true,false])for(const early of [true,false])for(const accept of [true,false])for(const safe of [true,false]){const r=MODEL.tls.compute({mode,valid,early,accept,safe}),last=r.events.at(-1);assert.equal(r.events[0].state.destinationPort,443);assert.equal(r.events[0].state.server_name,'api.example.test');if(!valid){assert.equal(last.state.delivered,false);assert.equal(last.state.failureGate,mode==='full'?'PKIX_OR_SERVICE_IDENTITY':'PSK_BINDER_OR_SCOPE');continue;}if(mode==='full'){assert.equal(last.state.delivered,true);assert.equal(last.state.earlyData,false);assert.equal(r.events[1].state.Certificate_SAN,'DNS:api.example.test');continue;}if(!early){assert.equal(last.state.delivered,true);assert.equal(last.state.earlyData,false);assert.equal(r.events[1].state.keyExchange,'psk_dhe_ke + X25519');}else if(!accept){assert.equal(last.state.retriedAfter425,true);assert.equal(last.state.sideEffectCount,safe?0:1);assert(r.events.some(e=>e.state.HTTPStatus===425&&e.drop));}else{assert.equal(last.state.replayObserved,true);assert.equal(last.state.sideEffectCount,safe?0:2);assert.equal(last.drop,!safe);}}
assert.equal(crypto.createHash('sha1').update('dGhlIHNhbXBsZSBub25jZQ==258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64'),'s3pPLMBiTxaQ9kYGzzhZRbK+xOo=');
for (const batch of [1024, 65536]) {
 const trace = MODEL.research.compute({scenario:'valid', batch}).events;
 const elapsed = trace[4].state.timeMs - trace[2].state.timeMs;
 assert(Math.abs(elapsed - 1000 * trace[5].state.seconds) < 1e-9);
 assert(trace.every((event, i) => !i || event.state.timeMs >= trace[i-1].state.timeMs));
 const corrupt = MODEL.research.compute({scenario:'corrupt', batch}).events[4].state;
 assert(corrupt.mismatchOffset >= 0 && corrupt.mismatchOffset < batch);
 assert.equal(Number(corrupt.expectedByte), corrupt.mismatchOffset % 256);
}
{const r=MODEL.ssh.compute({scenario:'success',verified:true}),last=r.events.at(-1).state;assert.equal(r.events[0].state.TCP,'49155→22');assert.equal(r.events[0].state.TTL,'64→61');assert.equal(r.events[1].state.message,'SSH_MSG_KEXINIT → KEX_ECDH_REPLY → NEWKEYS');assert.equal(r.events[2].state.identityAccepted,true);assert.equal(r.events[3].state.subsystem,'sftp');assert.equal(r.events[4].state.remoteSize,12582912);assert.equal(last.existingFinalOverwritten,false);assert.equal(last.delivered,true);}
{const r=MODEL.ssh.compute({scenario:'new',verified:false}),last=r.events.at(-1).state;assert.equal(last.failureGate,'HOST_ENROLLMENT');assert.equal(last.credentialsSent,false);assert.equal(last.SFTPChannelOpened,false);assert.equal(r.events.length,3);}
{const r=MODEL.ssh.compute({scenario:'changed',verified:true}),last=r.events.at(-1).state;assert.equal(last.failureGate,'HOST_KEY_MISMATCH');assert.equal(last.credentialsSent,false);assert.equal(last.presentedFingerprint,'SHA256:AbCd');assert.equal(r.events.length,3);}
{const r=MODEL.ssh.compute({scenario:'denied',verified:true}),last=r.events.at(-1).state;assert.equal(last.SFTPStatus,'SSH_FX_PERMISSION_DENIED');assert.equal(last.temporaryPreserved,true);assert.equal(last.finalCreated,false);assert.equal(last.failureGate,'PUBLICATION_AUTHORIZATION');}
{const r=MODEL.mail.compute({scenario:'delivered'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.selectedMX,'mx1.example.net.');assert.equal(r.events[1].state.TCP,'49160→25');assert.equal(r.events[1].state.TTL,'64→61');assert.equal(r.events[2].state.MAIL_FROM,'bounce@vendor.example');assert.equal(r.events[3].state.SPFAligned,false);assert.equal(r.events[3].state.DKIMAligned,true);assert.equal(r.events[4].state.receiverQueueID,'R789');assert.equal(last.mailboxVisible,true);assert.equal(last.readProven,false);assert.equal(last.delivered,true);}
{const r=MODEL.mail.compute({scenario:'deferred'}),last=r.events.at(-1).state;assert.equal(r.events[2].state.DATAStarted,false);assert.equal(r.events[2].state.RFC5322_From,null);assert.equal(last.SMTPReply,'451 4.3.0 temporary backend failure');assert.equal(last.DATACompleted,false);assert.equal(last.retryScheduled,true);assert.equal(last.failureGate,'SMTP_TRANSIENT');}
{const r=MODEL.mail.compute({scenario:'dmarc'}),last=r.events.at(-1).state;assert.equal(r.events[1].state.IPv4,`${r.events[3].state.connectingIP}→203.0.113.25`);assert.equal(r.events[3].state.SPF,'fail');assert.equal(r.events[3].state.DKIMReason,'body hash mismatch');assert.equal(last.SMTPReply,'550 5.7.1 DMARC policy rejection');assert.equal(last.receiverQueueID,null);assert.equal(last.retryScheduled,false);assert.equal(last.failureGate,'DMARC_POLICY');}
{const last=MODEL.mail.compute({scenario:'popdrop'}).events.at(-1).state;assert.equal(last.updateStateEntered,false);assert.equal(last.deletionProven,false);assert.equal(last.messageRemovedBySession,false);assert.equal(last.failureGate,'POP3_UPDATE_NOT_REACHED');}
{const r=MODEL.telemetry.compute({scenario:'success',before:1000000,after:1750000,seconds:10}),last=r.events.at(-1).state;assert.equal(r.events[0].state.TCP,'53000→57400');assert.equal(r.events[1].state.TTL,'64→63');assert.equal(r.events[1].state.payloadVisibleToRouter,false);assert.equal(r.events[2].state.streamMode,'SAMPLE');assert.equal(r.events[2].state.SyncResponse,true);assert.equal(r.events[3].state.ifHCOutOctets,1750000);assert.equal(r.events[3].state.targetTimestampNanoseconds,'1700000010000000000');assert.equal(last.rateBitPerSecond,600000);assert.equal(last.storageAcknowledged,true);assert.equal(last.delivered,true);}
{const r=MODEL.telemetry.compute({scenario:'reset',before:1000000,after:25000,seconds:10}),last=r.events.at(-1).state;assert.equal(r.events[3].state.ifCounterDiscontinuityTime,240);assert.equal(last.failureGate,'COUNTER_DISCONTINUITY');assert.equal(last.rateAvailable,false);assert.equal(last.gap,true);assert.equal(last.stored,false);}
{const r=MODEL.telemetry.compute({scenario:'disconnect',before:1000000,after:1750000,seconds:10}),last=r.events.at(-1).state;assert.equal(last.failureGate,'COLLECTION_TRANSPORT');assert.equal(last.collectionState,'DOWN');assert.equal(last.rateAvailable,false);assert.equal(last.stored,false);assert.equal(r.events.length,4);}
{const r=MODEL.discovery.compute({journey:'mdns',same:true,isolate:false,service:true}),last=r.events.at(-1).state;assert.equal(r.events[0].state.EthernetDestination,'01:00:5e:00:00:fb');assert.equal(r.events[0].state.IPv4TTL,255);assert.equal(r.events[0].state.DNS.QTYPE,'PTR');assert.equal(r.events[1].state.DNS.PTRCacheFlush,false);assert.equal(r.events[1].state.DNS.UniqueCacheFlush,true);assert.equal(r.events[2].state.TCP,'49170→8080');assert.equal(last.HTTPStatus,200);assert.equal(last.authenticatedByDiscovery,false);assert.equal(last.delivered,true);}
{const r=MODEL.discovery.compute({journey:'mdns',same:true,isolate:true,service:true}),last=r.events.at(-1).state;assert.equal(last.failureGate,'AP_CLIENT_ISOLATION');assert.equal(last.responderReceived,false);assert.equal(last.delivered,false);assert.equal(r.events.length,2);}
{const r=MODEL.discovery.compute({journey:'mdns',same:false,isolate:false,service:true}),last=r.events.at(-1).state;assert.equal(last.failureGate,'MDNS_LINK_SCOPE');assert.equal(last.delivered,false);}
{const r=MODEL.discovery.compute({journey:'mdns',same:true,isolate:false,service:false}),last=r.events.at(-1).state;assert.equal(last.failureGate,'ADVERTISED_SERVICE_LISTENER');assert.equal(last.TCPFlags,'RST,ACK');assert.equal(last.delivered,false);}
{const r=MODEL.discovery.compute({journey:'ssdp',same:true,isolate:false,service:true}),last=r.events.at(-1).state;assert.equal(r.events[0].state.requestLine,'M-SEARCH * HTTP/1.1');assert.equal(r.events[0].state.MAN,'"ssdp:discover"');assert.equal(r.events[1].state.UDP,'1900→53000');assert.equal(r.events[1].state.LOCATION,'http://192.168.50.9:8000/device.xml');assert.equal(r.events[2].state.TCP,'53001→8000');assert.equal(r.events[2].state.discoveryAuthorizesControl,false);assert.equal(last.HTTPStatus,200);assert.equal(last.actionAuthorized,false);assert.equal(last.delivered,true);}
{const r=MODEL.discovery.compute({journey:'ssdp',same:false,isolate:false,service:true}),last=r.events.at(-1).state;assert.equal(last.failureGate,'SSDP_SCOPE');assert.equal(last.HTTPFetchStarted,false);assert.equal(last.delivered,false);}
{const r=MODEL.tunnel.compute({kind:'pppoe',scenario:'success',mtu:1500}),last=r.events.at(-1).state;assert.equal(r.events[0].state.EtherType,'0x8863');assert.equal(r.events[0].state.PADI.code,'0x09');assert.equal(r.events[1].state.PADS.sessionID,'0x1001');assert.equal(r.events[2].state.PPPProtocolLCP,'0xc021');assert.equal(r.events[2].state.credentialsEncryptedByPAP,false);assert.equal(r.events[3].state.PPPProtocolIPCP,'0x8021');assert.equal(last.PPPProtocol,'0x0021');assert.equal(last.maxInnerIP,1492);assert.equal(last.delivered,true);}
{const r=MODEL.tunnel.compute({kind:'pppoe',scenario:'control',mtu:1500}),last=r.events.at(-1).state;assert.equal(last.PAP,'Authenticate-Nak');assert.equal(last.IPCPStarted,false);assert.equal(last.userTrafficAccepted,false);assert.equal(last.failureGate,'PPP_AUTHENTICATION');assert.equal(last.delivered,false);}
{const r=MODEL.tunnel.compute({kind:'pppoe',scenario:'oversize',mtu:1500}),last=r.events.at(-1).state;assert.equal(last.innerIPv4Bytes,1493);assert.equal(last.requiredEthernetPayload,1501);assert.equal(last.frameEmitted,false);assert.equal(last.failureGate,'PPPOE_MTU');assert.equal(last.delivered,false);}
{const r=MODEL.tunnel.compute({kind:'pppoe',scenario:'success',mtu:9000});assert.equal(r.events[0].state.PADI.PPPMaxPayload,8992);assert.equal(r.events[0].state.PADO.PPPMaxPayload,8992);assert.equal(r.events[1].state.PADR.PPPMaxPayload,8992);assert.equal(r.events[1].state.PADS.PPPMaxPayload,8992);assert.equal(r.events.at(-1).state.maxInnerIP,8992);}
{const r=MODEL.tunnel.compute({kind:'gre',scenario:'success',mtu:1500}),last=r.events.at(-1).state;assert.equal(r.events[0].state.outerIPProtocol,47);assert.equal(r.events[0].state.GRE.protocolType,'0x0800');assert.equal(r.events[0].state.maxInnerIP,1476);assert.equal(r.events[1].state.Layer2.length,3);assert.equal(r.events[1].state.outerTTL,'64→62');assert.equal(r.events[1].state.innerTTL,64);assert.equal(r.events.at(-1).to,3);assert.equal(last.innerTTL,'64→63');assert.equal(last.encryptedByGRE,false);assert.equal(last.authenticatedByGRE,false);assert.equal(last.delivered,true);}
{const r=MODEL.tunnel.compute({kind:'gre',scenario:'control',mtu:1500}),last=r.events.at(-1).state;assert.equal(r.events.length,1);assert.equal(last.arpAttempted,false);assert.equal(last.recursive,true);assert.equal(last.outerPacketEmitted,false);assert.equal(last.remoteGRECounterDelta,0);assert.equal(last.failureGate,'GRE_RECURSIVE_UNDERLAY');}
{const r=MODEL.tunnel.compute({kind:'gre',scenario:'oversize',mtu:1500}),last=r.events.at(-1).state;assert.equal(r.events.length,1);assert.equal(last.arpAttempted,false);assert.equal(last.innerIPv4Bytes,1477);assert.equal(last.requiredOuterBytes,1501);assert.equal(last.ICMP,'Type 3 Code 4; next-hop MTU 1476');assert.equal(last.failureGate,'GRE_PMTU');assert.equal(last.delivered,false);}
{const r=MODEL.ftp.compute({kind:'ftps',scenario:'success'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.TCP,'51000→21');assert.equal(r.events[0].state.TLS.serviceIdentity,'ftp.example.test');assert.equal(r.events[1].state.dataProtection,'Private');assert.equal(r.events[1].state.passivePort,50000);assert.equal(r.events[2].state.dataTCP,'192.0.2.20:51001→203.0.113.21:50000');assert.equal(r.events[2].state.dataTLSStarted,true);assert.equal(last.finalReply,'226 Closing data connection');assert.equal(last.dataBytes,384);assert.equal(last.delivered,true);}
{const r=MODEL.ftp.compute({kind:'ftps',scenario:'failure'}),last=r.events.at(-1).state;assert.equal(last.failureGate,'FTPS_PASSIVE_DATA_PATH');assert.equal(r.events[2].state.dataTLSStarted,false);assert.equal(r.events[2].state.preliminaryReply,null);assert.equal(last.dataSYNACK,false);assert.equal(last.dataTLSCompleted,false);assert.equal(last.reply226,false);assert.equal(last.delivered,false);}
{const r=MODEL.ftp.compute({kind:'tftp',scenario:'success'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.UDP,'192.0.2.20:53000→203.0.113.21:69');assert.equal(r.events[0].state.opcode,1);assert.equal(r.events[1].state.serverTID,55000);assert.equal(r.events[1].state.DATA.payloadBytes,512);assert.equal(r.events[2].state.DATA.block,2);assert.equal(last.DATA.block,3);assert.equal(last.DATA.payloadBytes,0);assert.equal(last.assembledBytes,1024);assert.equal(last.duplicateSafe,true);assert.equal(last.delivered,true);}
{const r=MODEL.ftp.compute({kind:'tftp',scenario:'failure'}),last=r.events.at(-1).state;assert.equal(last.unexpectedSourcePort,55001);assert.equal(last.ERROR.opcode,5);assert.equal(last.ERROR.errorCode,5);assert.equal(last.validServerTID,55000);assert.equal(last.validTransferPreserved,true);assert.equal(last.failureGate,'TFTP_UNKNOWN_TID');}
{const r=MODEL.ftp.compute({kind:'sctp',scenario:'success'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.IPProtocol,132);assert.equal(r.events[0].state.commonVerificationTag,'0x00000000');assert.equal(r.events[1].state.INIT_ACK.cookieIntegrityProtected,true);assert.equal(r.events[2].state.chunk,'COOKIE ECHO');assert.equal(r.events[3].state.associationState,'ESTABLISHED');assert.match(r.events[3].state.chunks[1],/TSN=1000 Stream=0 SSN=0/);assert.match(r.events[3].state.chunks[2],/TSN=1001 Stream=1 SSN=0/);assert.equal(last.SACK.cumulativeTSNAck,1001);assert.equal(last.bandwidthAggregated,false);assert.equal(last.delivered,true);}
{const r=MODEL.ftp.compute({kind:'sctp',scenario:'failure'}),last=r.events.at(-1).state;assert.equal(last.errorCause,'Stale Cookie Error');assert.equal(last.associationState,'CLOSED');assert.equal(last.DATAAccepted,false);assert.equal(last.failureGate,'SCTP_STALE_COOKIE');assert.equal(last.delivered,false);}
{const r=MODEL.ipv6.compute({scenario:'success'}),last=r.events.at(-1).state;assert.equal(r.events[0].state.ICMPv6,'Type 135 Code 0 Neighbor Solicitation');assert.equal(r.events[0].state.IPv6,'::→ff02::1:ff00:20');assert.equal(r.events[2].state.RouterLifetimeSeconds,1800);assert.equal(r.events[4].state.targetAddress,'fe80::1');assert.equal(r.events[5].state.neighborState,'REACHABLE');assert.equal(r.events[6].state.HopLimit,'64→63');assert.equal(last.HTTPStatus,200);assert.equal(last.delivered,true);}
{const r=MODEL.ipv6.compute({scenario:'dad'}),last=r.events.at(-1).state;assert.equal(last.addressState,'DADFAILED');assert.equal(last.failureGate,'DUPLICATE_ADDRESS');assert.equal(last.TCPAttempted,false);}
{const r=MODEL.ipv6.compute({scenario:'no-ra'}),last=r.events.at(-1).state;assert.equal(last.defaultRoute,'NONE');assert.equal(last.failureGate,'ROUTER_ADVERTISEMENT');assert.equal(last.linkLocalReachability,true);}
{const r=MODEL.ipv6.compute({scenario:'nd'}),last=r.events.at(-1).state;assert.equal(last.neighborState,'INCOMPLETE→FAILED');assert.equal(last.EthernetFrameCreated,false);assert.equal(last.failureGate,'NEIGHBOR_DISCOVERY');}
{const r=MODEL.ipv6.compute({scenario:'expired'}),last=r.events.at(-1).state;assert.equal(last.addressPreferred,true);assert.equal(last.defaultRoute,'EXPIRED');assert.equal(last.NeighborSolicitationSent,false);assert.equal(last.failureGate,'DEFAULT_ROUTER_LIFETIME');}
for(const a of APPLIED){assert(!Learning.grade(a.id,'wrong'));assert(Learning.grade(a.id,a.answer));}assert.equal(Object.keys(Learning.export().applied).length,12);
assert.throws(()=>Learning.validate({...Learning.export(),reviews:{999:{due:0,interval:1}}}));
const before=JSON.stringify(Learning.export());assert.throws(()=>run('validateBackup({version:2,completed:[],bookmarks:[],notes:{},scores:{},training:{version:999}})'));assert.equal(JSON.stringify(Learning.export()),before);
Learning.recordQuiz(1,{right:3,total:3,date:new Date().toISOString()});assert(Learning.export().reviews[1]);assert.equal(Learning.export().quizHistory[1].length,1);
for(const lang of ['en','ta'])for(const route of ['academy','challenges','review','research','validation']){c.location.hash='#'+route;run(`lang='${lang}';renderRoute()`);assert(!el('#content').innerHTML.includes('undefined'));if(lang==='ta')assert(/[\u0b80-\u0bff]/.test(el('#content').innerHTML));}
Learning.start();assert.equal((el('#content').innerHTML.match(/name="exam-\d+"/g)||[]).length,90);Learning.submit();assert.equal(Learning.export().attempts.length,0);
for(let i=0;i<30;i++)for(const f of listeners.change)f({target:{dataset:{exam:String(i)},value:'0'}});
Learning.submit();assert.equal(Learning.export().attempts.length,1);assert.equal(Learning.export().attempts[0].total,30);Learning.submit();assert.equal(Learning.export().attempts.length,1);
const m=run('MASTERCLASSES');for(const l of m){assert(l.sections.length>=7);assert(l.sections.map(s=>s.body.en).join(' ').split(/\s+/).length>=1000);assert.equal(l.questions.length,8);assert(l.investigations.length>=3);for(const inv of l.investigations)for(const k of ['title','prediction','procedure','evidence','rubric'])assert(inv[k].en&&/[\u0b80-\u0bff]/.test(inv[k].ta));}
console.log('PASS: assessment persistence, validation and grading; bilingual practice routes; bootstrap and congestion math; TCP/QUIC causality; masterclass depth.');
