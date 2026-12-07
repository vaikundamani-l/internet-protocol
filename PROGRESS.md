# Continuation checkpoint

The course is published at https://vaikundamani-l.github.io/internet-protocol/.

## Completed and pushed

- 65 bilingual chapters, 210 chapter questions, 55 named teaching models.
- Three extended masterclasses, 30-question final practice exam, 12 graded calculations, mastery records and spaced revision.
- Paired bootstrap research tool, observed loopback packet downloads, real cryptography and TLS exercises.
- Separate commits for FRR identity/ownership, empty namespace-list handling, and simulation focus/contrast fixes.
- Real FRR 8.4.4 OSPF alternate-route/restoration and BGP import allow/deny checks passed in run 43348384576.
- Isolated namespace routing/firewall acceptance checks passed in that run.

## Lesson-depth editorial pass

- Chapter 9 now traces exact DAD NS/NA, RS/RA flags and lifetimes, global-address DAD, route-first default-router NDP, routed Layer-2 replacement, Hop Limit change and an HTTP response. Its failure paths preserve observable state for duplicate addressing, absent RA, failed neighbor resolution and an expired default-router lifetime.
- The next pending foundation depth task is Chapter 10.

- Chapter 8 now calculates aligned CIDR intervals and VLSM allocations, then follows a concrete HTTPS tuple through longest-prefix selection, ARP, router Layer-2 replacement and response. Its failure branches reject an overlapping child before publication, expose a summary-hole forwarding loop, and demonstrate supported point-to-point /31 semantics.
- The next pending foundation depth task is Chapter 9.

- Chapter 7 audit corrected the forward ARP target to the on-link server and added the Path MTU Discovery reference.
- Chapter 7 now traces exact IPv4 Version/IHL/Total Length/Identification/flags/offset/TTL/Protocol/checksum fields through route lookup, Layer-2 replacement and server response. Its branches expose TTL expiry, DF/MTU ICMP feedback, three-fragment reassembly and loopback scope without fabricating higher-layer success.
- The next pending foundation depth task is Chapter 8.

- Chapter 6 now traces infrastructure Wi-Fi address roles, SSID-to-VLAN classification, exact 802.1Q TPID/TCI fields, VLAN-scoped learning, access-tag removal and reverse server delivery. Its failure branches expose AP client isolation, a physically-up trunk that excludes VLAN 10, and a redundant-link Layer-2 loop with concrete observable evidence.
- Chapter 7 was the next pending foundation depth task at this checkpoint.

- Chapter 5 audit aligned the on-link ARP reply and IPv4 delivery with the same peer, exposed INCOMPLETE during resolution, and clarified how to verify duplicate IPv4 ownership.

- Chapter 5 now traces route-first next-hop selection, complete Ethernet/ARP request and reply fields, neighbor-cache state, queued IPv4 release, router Layer-2 replacement and TTL change. Its failure branches expose unanswered resolution and conflicting IPv4 ownership with concrete observable evidence.
- Chapter 6 was the next pending foundation depth task at this checkpoint.

- Chapter 4 audit aligned topology labels with the MAC move and loop scenarios and added regression checks for both paths.

- Chapter 4 now separates frame acceptance, VLAN-scoped source learning, destination lookup, egress eligibility and receiver acceptance. It calculates minimum-frame padding, follows unknown-to-known unicast, MAC moves and aging, and diagnoses stale static FDB state and Layer-2 loops. Its visualization exposes real MAC/IP/TCP/ARP fields, ingress classification, FDB keys, per-port copies, preserved IPv4 TTL, regenerated egress FCS, VLAN isolation, MAC flapping and a no-hop-limit loop failure.
- The next pending foundation depth task is Chapter 5.

- Chapter 3 now distinguishes capacity, offered load, throughput and application goodput at explicit counting boundaries; calculates store-and-forward serialization and queue growth; and separates RTT, one-way delay, propagation, processing and delay variation. Its visualization follows concrete bulk TCP and interactive UDP tuples through a 10 Mbit/s bottleneck, exposes queue bytes and loaded RTT, then branches into ECN CE/ECE/CWR feedback and queue drain or finite drop-tail overflow.

- Chapter 2 audit corrected the forwarding-lifetime check for packets that also exceed the egress MTU. The regression covers IPv4 and IPv6 Time Exceeded and confirms the server sees no packet.

- Chapter 2 now separates conceptual layers from actual protocol data units, calculates HTTP→TLS→TCP→IP→Ethernet sizes, traces endpoint and hop-local field scope, and treats decapsulation as ordered validation/demultiplexing. Its HTTPS visualization declares connection prerequisites, exposes all seven conceptual transformations, performs a concrete router Layer-2/FCS rewrite and forwarding-lifetime change, decapsulates at the server, and returns an HTTP 200 response; MTU and TTL/Hop Limit branches stop at the correct gate with observable ICMP state.

- Chapter 1 now distinguishes statistical multiplexing from capacity, ARPANET/NCP from internetworking, the RFC 801 transition from a single invention date, and the Web from the Internet service beneath it. Two calculated/diagnostic worked cases, two evidence-led investigations and three solved bilingual exercises pass the depth contract. Its visualization now branches across 1969 packet queueing, the 1974 gateway boundary, the 1983 NCP/IP-TCP relay migration and the 1990 Web application boundary with mechanism-specific failure evidence.

- Chapter 65 audit corrected the failure cost to 9 consistently and now traces the selected Ethernet links through destination receipt. Echo Reply remains a separate observation. The foundation depth pass has now moved through Chapter 2 and resumes at Chapter 3.

- Chapters 31–65 now have extended bilingual theory, worked examples, troubleshooting investigations and solved exercises.
- Chapter 65 now joins OSPF Hello/LSA evidence, calculated SPF paths, RIB/FIB and ARP state, packet forwarding and exact BGP prefix policy. Its model exposes the B–D withdrawal, alternate calculated path, per-hop Layer-2 rewrite, TTL change, permitted /32 and offered denied sibling.
- Chapter 64 now follows stub transport through cold iterative referrals, constrained glue, routed Layer-2 replacement, TCP fallback, cache lifetime and DS/DNSKEY/RRSIG validation. Its model distinguishes authenticated resolver-channel transport from SECURE, INSECURE and BOGUS DNS data outcomes.
- Chapter 63 now traces TCP handshake options, per-hop Layer-2 replacement, byte sequence intervals, cumulative ACK/SACK state, receive-window rejection and evidence-supported RTO recovery. Its depth work distinguishes transport receipt from TLS, HTTP and durable application commit.
- The Chapter 63 audit verified monotonic model times and added concrete Ethernet addresses. The Chapter 62 audit verified that a blocked passive TCP connection does not start data TLS or LIST.
- Chapter 62 now traces FTP's independent control/data connections, explicit FTPS AUTH TLS/PBSZ/PROT P/EPSV gates, baseline TFTP TIDs/opcodes/block termination and SCTP cookie/TSN/stream/SACK state. Its visualization includes concrete tuples, fields, timing and evidence-preserving passive-port, unknown-TID and stale-cookie failures.
- Chapter 61 now traces PPPoE PADI/PADO/PADR/PADS and Session-ID allocation into LCP, PAP and IPCP, then contrasts that state machine with GRE inner/outer routing, Protocol 47, per-hop Layer-2 rewrites, independent TTL changes and PMTU failure evidence.
- Chapter 61 audit verified that failed GRE attempts stop before ARP or encapsulation and that successful forwarding ends at the LAN server.
- Chapter 60 audit corrected the response TTL recommendation and local-link source check in both languages.
- Chapter 60 now traces mDNS/DNS-SD and SSDP as real packet/state journeys. It covers TTL/Hop Limit 255, probing, cache-flush and goodbye behavior, PTR/SRV/TXT/A assembly, M-SEARCH response fields, LOCATION retrieval, ARP/TCP/HTTP follow-through and separate AP-isolation, VLAN-scope and stale-listener failures.
- The Chapter 59 audit corrected ICE nomination narration and the distinction between SRTP key export and SCTP over DTLS. The Node test suite passed. Browser checks stopped at launch because the Playwright Chromium executable was missing.
- Chapter 39's multicast model now traces receiver membership, ASM/SSM tree state, RPF acceptance and downstream delivery with actual `(S,G)`, IP, UDP-port and interface state rather than a two-step availability diagram.
- Chapter 40's MPLS model now traces a two-label L3VPN packet through VRF classification, label push/swap/PHP, Route Target import and delivery/drop state, including stack bits and overhead.
- Chapter 41's DNS model now traces stub transport, cache branching, parent referral/glue, child authority, DNSSEC SECURE/INSECURE/BOGUS outcomes and authenticated positive or negative delivery.
- Chapter 42's browser-protocol model now traces cookie selection, CORS preflight/actual response gates and WebSocket Origin/session/upgrade/masking/message-authorization branches with concrete fields and close codes.
- The Chapter 42 CORS regression test now requires a failed preflight Origin check to stop the actual credentialed request; method/header permission alone can no longer produce a false `actualSent` state.
- Chapter 43 now separates PKIX path validation, RFC 9525 service identity, CertificateVerify/Finished transcript proofs, PSK+DHE resumption and 0-RTT replay; its model includes full/resumed fields, timing, HTTP 425 retry and duplicate-effect failure state.
- Chapter 44 now traces EVPN route import into VXLAN forwarding, exact inner/outer headers, VNI 5000, UDP/4789, per-hop outer Layer-2 rewrite, TTL change and decapsulation. Its model exposes distinct RT-import and MTU failure gates, while the lesson adds Type 2/Type 3, BUM, mobility, multihoming and SDN reconciliation depth.
- Chapter 44 follow-up QA corrected the EVPN advertisement and final decapsulation arrow directions and added chapter-specific Tamil, reduced-motion, mobile-overflow and accessibility browser checks.
- Chapter 44 references now include the primary ONF SDN Architecture 1.1 source for its SDN control/forwarding claims.
- Chapter 45 now traces AWS VPC longest-prefix routing, stateful Security Groups, ordered stateless Network ACLs, independent ALB health/client/backend conversations and documented all-unhealthy fail-open risk. Its model shows concrete front-end, health and backend tuples with TLS termination and separate route, policy, listener and return-path failure gates.
- Chapter 46 now traces a declared Kubernetes cross-node path from Service DNS and ClusterIP through EndpointSlice readiness, DNAT to targetPort, independent logical source-egress and destination-ingress requirements, VXLAN encapsulation, a distinct underlay-router hop, Node B decapsulation, reverse encapsulation and reverse NAT. Its model exposes concrete tuples, VNI/UDP/DF fields, bidirectional Layer-2 rewrites and independent DNS, endpoint, policy and MTU/ICMP failure gates.
- Chapter 47 now traces distinct mobile, GEO and constrained-IoT mechanisms. It correlates 5G handover with QUIC packet-number recovery and PDU-address continuity, derives GEO propagation/BDP/flight ceilings, and follows 6LoWPAN fragment offsets through CoAP Message ID/Token acknowledgement and duplicate-safe retransmission. Independent handover-route, fragment-reassembly, flight-cap and ACK-loss states have model and browser coverage.
- Chapter 48 now traces a bounded NETCONF route transaction from capability and identity checks through revision preconditions, candidate validation, confirmed commit, NMDA intended/operational state, ARP resolution, canary forwarding, Layer-2 rewrite, service response and confirmation or automatic rollback. Its second path rejects cross-epoch counter rates and correlates a W3C Trace Context request with interface rate and database latency.
- Chapter 49 now traces length-prefixed Python TCP chat through fragmented and coalesced stream reads, UTF-8 octet counting and two independent relay connections. The executable self-test and visualization reject oversized lengths, partial-frame EOF and slow-drip deadlines, and distinguish an empty frame from socket EOF.
- Chapter 50 now traces a Java ECHO/FILE grammar from operation and big-endian length through exact payload assembly, fixed-path `CREATE_NEW` storage and a framed SHA-256 acknowledgment. Its executable probes and visualization cover Tamil echo, byte-equal binary transfer, oversize and partial-EOF rejection, existing-file preservation and a shared whole-request deadline.
- Chapter 50 follow-up QA replaced a fabricated fixed client port with the Java program's real OS-assigned ephemeral-port semantics and explicitly marked model timestamps as explanatory rather than measured. Model and browser regressions now guard those endpoint claims.
- Chapter 51 now traces an authenticated resumable object across metadata identity, verified-prefix negotiation, bounded chunk responses, interrupted state, final digest and atomic create-if-absent publication. Live tests reject challenged wrong credentials, corrupt prefixes and changed sidecars without mutating verified partial bytes; the model exposes corresponding 401, 409, identity, chunk-digest and final-name gates.
- Chapter 52 now records resolver, per-candidate TCP and plaintext HTTP evidence as distinct claims. The executable acceptance test proves loopback resolve/connect/HTTP success and stopped-listener refusal, while the visualization covers SYN/RST, timeout uncertainty, malformed status and IPv6/IPv4 mixed outcomes. A browser regression specifies bilingual narration, mobile overflow, reduced-motion and accessibility checks; execution still requires the Playwright browser binaries.
- Chapter 52 follow-up QA corrected the HTTP evidence boundary: the CLI now validates numeric HTTP major/minor versions, status codes 100–599 and final CRLF, reports `status_code`, cites RFC 9112 for status-line grammar and has executable rejection tests for `HTTP/banana` and status 999.
- Chapter 53 now derives the A–R1–R2–B namespace topology, forwarding routes, per-hop Layer-2 rewrites, TTL changes and stateful R1 forward policy. Its model traces a real TCP 8053 and HTTP round trip and distinguishes a counter-proven ICMP policy drop from an R2 return-route failure that leaves conntrack `UNREPLIED`.
- Chapter 54 now treats benchmark output as a chain of bounded evidence: fixed payload and timing boundary, TCP stream-safe echo reconstruction, byte equality, randomized paired order, raw differences and repeatability. Its model exposes 1,024-byte/256-wait and 65,536-byte/4-wait mechanisms, corrupt-echo rejection and an `ORDER_CONFOUNDING` branch rather than reusing a generic queue diagram.
- Chapter 55 now follows SSH from TCP/22 and per-hop Layer-2/TTL changes through algorithm negotiation, exchange-hash signature, independently bound host identity, user authentication and an SFTP-only channel. Its model separates first-contact and changed-key stops from filesystem publication denial, and requires a verified temporary object plus no-overwrite rename for successful publication.
- Chapter 56 now follows mail from MX resolution and a concrete SMTP TCP/25 hop through envelope/message identities, STARTTLS, SPF, DKIM, DMARC, queue responsibility, local delivery and a separate IMAP or POP3 session. Its model distinguishes 451 deferred retry, forwarding-broken authentication with permanent DMARC rejection, aligned-DKIM delivery and POP3 disconnect before deletion commit.
- Chapter 57 now explains NTP four-timestamp algebra, asymmetric-delay bias, oscillator ppm drift, step versus slew, monotonic elapsed time and bounded source claims. It also develops PTP timestamp placement, correction/error budgets, boundary/transparent clock roles, profile consistency and independent-reference diagnosis.
- `tests-depth.cjs` enforces the structure, Tamil pairing and minimum instructional depth for every added supplement.
- The exact chapter-by-chapter status is maintained in `LESSON_DEPTH.md`; chapters not listed as complete there remain pending.

- Chapter 54 follow-up QA corrected milliseconds, the corrupt echo offset and Tamil scenario controls. Model regressions check both batch sizes.

- Follow-up audit corrected the Chapter 57 PTP error bound and the Chapter 56 forwarding, IMAP and POP3 trace evidence.

## Current verification

Run: https://github.com/vaikundamani-l/internet-protocol/actions/runs/43348384576

All 30 browser checks passed: zero failed, skipped or flaky cases. Both workflow jobs passed. Raw browser, privileged-network and routing reports are now retained under evidence/. validation.json and VALIDATION.md record the tested commit and run. Preserve the original observed PCAP and its provenance rather than replacing it with unrelated output.

## Boundaries that remain

Independent human technical/Tamil editorial sign-off, physical-device/screen-reader/radio checks and production-scale security/load validation are not complete. Some lesson models share mechanisms; the course does not claim to implement every protocol or cover every Internet standard. Progress is browser-local with backup/import, without account-based synchronization.

Push each completed task separately. Check the current remote head before continuing, preserve user changes, and never describe a configured but unexecuted test as passed.


## Chapter 10 depth supplement

Added bilingual ICMP/MTU/fragmentation theory, worked calculations, evidence-led troubleshooting, solved exercises and RFC references. The lesson trace now exposes concrete tuples, IP/ICMP fields, MTU decisions and fragment arithmetic. The repository CI unit/content step passed, including npm test and tests-depth.cjs, and the controlled loopback packet step passed. Browser and privileged-routing jobs were still running at this ledger update.
