# Lesson-depth completion ledger

This ledger tracks the requested second editorial pass: deeper explanations, fully worked examples, evidence-led troubleshooting and solved exercises in both English and Tamil. English protocol names, packet fields, commands and equations remain unchanged in Tamil mode.

The base course still contains all 65 bilingual chapters. A chapter is marked **depth complete** here only after its supplement passes automated structure, bilingual-text and minimum-depth checks. This avoids presenting planned material as finished.

## Completed depth supplements

| Chapters | Subject | Added depth per chapter | Status |
| --- | --- | --- | --- |
| 1 | Internet origins: statistical multiplexing, ARPANET/NCP, internetwork gateways, the 1983 IP/TCP migration and the Web/application boundary | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, mechanism/failure visualization | Depth complete and validated |
| 2 | Layer responsibilities, HTTPS encapsulation/decapsulation, byte accounting, per-hop Ethernet replacement and observation boundaries | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, routed request/response visualization | Depth complete and validated |
| 3 | Rate boundaries, serialization/propagation/processing/queueing delay, backlog conservation, loaded latency and congestion feedback | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, ECN/drop-tail visualization | Depth complete and validated |
| 4 | Ethernet frame boundaries, VLAN-scoped source learning, destination forwarding, flooding, MAC moves, aging and Layer-2 loops | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, learning/flooding/loop visualization | Depth complete and validated |
| 5 | Route-first IPv4 neighbor selection, ARP fields, cache states, unresolved neighbors and duplicate-address conflicts | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, route/resolution/conflict visualization | Depth complete and validated |
| 6 | Wi-Fi address roles, VLAN ingress classification, 802.1Q tag transformations and spanning-tree loop control | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, mechanism/failure visualization | Depth complete and validated |
| 7 | IPv4 parsing bounds, exact header fields, TTL/checksum forwarding changes, MTU/fragmentation and special-purpose scope | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, forwarding/failure visualization | Depth complete and validated |
| 8 | CIDR interval arithmetic, aligned VLSM allocation, longest-prefix forwarding, summary holes and point-to-point /31 semantics | 4 extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 solved exercises, allocation/forwarding/failure visualization | Depth complete and validated |
| 31–65 | Addressing, link, switched-topology, IPv6 translation, TCP, routing, MPLS, DNS, browser protocol security, TLS, VXLAN/EVPN/SDN, cloud VPC/load-balancer, Kubernetes, mobile/satellite/constrained-IoT, network automation/observability engineering, framed TCP projects, authenticated resumable sharing, evidence-first endpoint diagnostics, two-router stateful forwarding, reproducible TCP benchmark research, SSH/SFTP host-key lifecycle, authenticated mail delivery, NTP/PTP timing uncertainty, SNMP/syslog/streaming-telemetry evidence, WebSocket/SSE/WebRTC connectivity, local discovery, PPP/PPPoE/GRE encapsulation, FTP/FTPS/TFTP/SCTP service protocols, TCP engineering, DNS resolver engineering and operational OSPF/BGP routing | 3 or more extended theory sections, 2 multi-step worked cases, 2 troubleshooting investigations, 3 or more solved exercises, cross-topic connections | Depth complete and validated |

Chapter 44's follow-up audit verified the depth contract and corrected the visualization so the EVPN Type 2 advertisement travels from the remote VTEP to the ingress VTEP and final decapsulation terminates at the remote VTEP/host. Reduced-motion, Tamil narration, mobile overflow and accessibility now have chapter-specific browser regression coverage.

Chapter 45 now separates route, Security Group, Network ACL, listener, target and application gates. Its visualization traces independent health, client and backend connections with real tuples, TLS termination, Layer-2 transit effects and distinct front-route, front-policy, backend and stateless-return failures.

Chapter 46 now separates Service DNS, ClusterIP identity, EndpointSlice readiness, targetPort translation, independent egress/ingress NetworkPolicy decisions and the CNI data path. Its declared VXLAN visualization traces DNAT, real inner/outer tuples, DF-aware tunnel overhead, distinct Node/underlay-router hops, forward and reverse Layer-2 rewrites and TTL changes, decapsulation, reverse NAT, and distinct DNS, endpoint, policy and MTU/ICMP failures. The policy gates are explicitly logical requirements rather than a claimed implementation evaluation order.

Chapter 47 now separates radio attachment, PDU Session, IP-address, transport and application continuity; derives the GEO propagation floor, BDP and flight-size ceiling; and traces 6LoWPAN fragmentation plus CoAP duplicate handling. Its visualization exposes a failed or recovered 5G handover, queue-sensitive GEO BDP/flight limits, and distinct IoT fragment-loss and ACK-loss branches with real tuples, packet numbers, fragment sizes/offsets, Message ID, Token and side-effect count.

Chapter 48 now separates source intent, NETCONF candidate/running state, NMDA intended and operational state, forwarding evidence and service outcome. Its visualization traces capability and identity discovery, revision-conflict rejection, YANG validation, confirmed commit, next-hop resolution, real canary tuple and router Layer-2 rewrite, confirmation or timed rollback, plus counter-discontinuity and trace-correlation investigations.

Chapter 49 now treats TCP as an ordered byte stream rather than a message transport. Its executable Python project and visualization cover four-octet big-endian framing, fragmented and coalesced reads, UTF-8 octet length, independent relay connections and sequence spaces, zero-length frames, oversized declarations, incomplete-frame EOF and a single whole-frame deadline. The lesson also distinguishes `sendall()` completion from peer parsing or display.

Chapter 50 now defines the Java request/response grammar byte for byte and separates stream completeness, allocation bounds, a monotonic whole-request deadline, `CREATE_NEW` storage policy, SHA-256 acknowledgment meaning and independent disk verification. Its executable acceptance test and visualization cover Tamil echo, verified binary upload, oversized declaration, incomplete-frame EOF, existing-destination refusal and slow-drip deadline failure.

Chapter 50's follow-up audit corrected the visualization endpoint to match the executable Java client: the server is fixed at loopback port 9050, while the client source port is OS-assigned and ephemeral rather than a fabricated fixed 52000. The model now also labels its event times as explanatory instead of measured packet-capture timestamps, with regression coverage for both claims.

Chapter 51 now separates bearer authorization, encrypted-channel requirements, immutable snapshot identity, prefix proof, per-chunk verification, complete-object verification and no-overwrite publication. Its executable project and visualization cover pause/resume offsets, concrete HTTP headers and status codes, wrong-token 401 challenge, corrupt-prefix 409, changed identity, corrupt response body and final-name race while preserving verified state.

Chapter 52 now treats endpoint diagnosis as a sequence of bounded claims rather than a single reachability verdict. Its executable CLI and visualization preserve resolver, per-address IPv6/IPv4 TCP and plaintext HTTP evidence; distinguish RST refusal, connect timeout, response timeout and malformed status; expose sequential-attempt timing versus Happy Eyeballs; and retain mixed outcomes such as IPv6 timeout with IPv4 HTTP 503.

Chapter 52's follow-up audit replaced a loose `HTTP/` prefix claim with an executable bounded status-line gate: numeric major/minor version, status code 100–599, optional bounded reason phrase and final CRLF. It now cites RFC 9112 for message grammar separately from RFC 9110 HEAD semantics, emits numeric `status_code`, and rejects malformed versions and out-of-range codes in live acceptance tests.

Chapter 53 now explains namespace and veth isolation, route ownership, per-hop Ethernet replacement, IPv4 TTL/checksum changes and R1 forward-hook conntrack decisions. Its visualization follows a concrete TCP 8053 handshake and HTTP response across A–R1–R2–B, then branches into a final-rule ICMP policy drop and a missing R2 return-route failure with observable counters and state.

Chapter 54 now distinguishes application batch size, closed-loop echo waits, TCP byte-stream behavior and loopback application goodput from TCP segment size or link capacity. Its visualization follows the actual benchmark timing and integrity gates, records concrete TCP/IP and JSONL fields, and rejects corrupt echo evidence or a batch/order-confounded schedule instead of manufacturing a speed conclusion.

Chapter 55 now separates TCP reachability, SSH key exchange, host identity, user authentication, channel authorization, SFTP operations and file publication evidence. Its visualization traces real endpoint/port, Layer-2 and TTL effects, negotiated algorithms, exchange-signature and host-key gates, an SFTP-only channel, verified temporary upload and no-overwrite publication, with distinct first-contact, changed-key and rename-denial failures.

Chapter 56 now separates submission, relay, SMTP responsibility, local delivery and mailbox access; preserves envelope, visible-author and transport identities; and evaluates SPF, DKIM authentication and DMARC alignment independently. Its visualization traces MX preference, a concrete TCP/25 hop, Layer-2/TTL changes, STARTTLS, SMTP commands, queue IDs, aligned DKIM delivery, 451 retry, forwarding-broken DMARC and uncertain POP3 deletion before QUIT.

Chapter 57 now derives NTP offset and delay while exposing asymmetric-path bias, oscillator drift, clock discipline and monotonic-time boundaries. It distinguishes PTP one-step/two-step timestamping, boundary and transparent clocks, correction uncertainty, profile/domain checks and evidence-led verification against an independent reference.

Chapter 57 audit clarified that 15 µs bounds the magnitude of the modeled PTP timing error from above. The Chapter 56 audit aligned the relay IP with SPF evidence, corrected IMAP FETCH syntax, and clarified POP3 pre-QUIT retention.

Chapter 58 now separates SNMP counter identity and epochs, syslog event and delivery boundaries, and gNMI subscription/freshness semantics. Its visualization follows an authenticated TLS/HTTP2 gNMI stream through a routed Layer-2 rewrite, exact target/path/timestamp fields, a stored rate, a counter-discontinuity rejection and a stale-data transport failure.

Chapter 59 now separates WebSocket/SSE delivery semantics, application signaling, ICE checks and nomination, authenticated TURN allocation state, consent and DTLS-SRTP/SCTP protection. Its visualization follows WSS signaling, concrete STUN mappings, NAT and routed Layer-2 changes, direct nomination, TURN fallback, refresh state and a no-valid-pair failure.

Chapter 59 audit clarified the successful ICE nomination exchange and distinguished DTLS-SRTP key export from SCTP encapsulation inside DTLS. The routed check now displays concrete illustrative Ethernet addresses.

Chapter 60 now separates mDNS link scope, probing, cache-flush and TTL state from DNS-SD record assembly and later service connectivity. Its visualization follows real PTR/SRV/TXT/A fields into ARP, TCP and HTTP, or follows SSDP M-SEARCH, randomized response, LOCATION and a separate HTTP fetch, with distinct VLAN, AP-isolation and stale-listener failures.

Chapter 61 now separates PPPoE discovery/session framing, PPP LCP/authentication/IPCP phases and GRE inner/outer routing. Its visualization exposes real EtherTypes, Codes, Session-ID and PPP Protocol fields; GRE Protocol 47, Protocol Type, Layer-2 rewrites and dual TTL behavior; plus authentication, recursive-underlay and PMTU failures.

Chapter 60 audit aligned the bilingual IP TTL guidance with RFC 6762 §11 and distinguished it from DNS record TTL.

Chapter 61 audit corrected GRE failure ordering and the final delivery arrow.

Chapter 62 now separates FTP control and data connections, explicit FTPS control/data TLS state, TFTP's two-TID stop-and-wait transfer and SCTP association-wide reliability from per-stream ordering. Its visualization traces concrete control replies, passive data tuples, independent TLS handshakes, TFTP opcodes/blocks/unknown-TID rejection, SCTP Verification Tags/cookies/TSNs/SSNs/SACKs and distinct passive-port, transfer-identity and stale-cookie failures.

Chapter 63 now separates the routed TCP four-tuple, independent sequence spaces, receive flow control, congestion limits, SACK evidence, retransmission triggers and application commit boundaries. Its visualization traces SYN option negotiation, router Layer-2 replacement and TTL change, exact byte intervals, cumulative ACK/SACK state, receive-window rejection and an explicit RTO fallback without manufacturing a fast-retransmit threshold.

Chapter 64 now separates stub transport, iterative referrals, constrained glue, DNS message evidence, positive and negative cache state, TCP fallback, encrypted resolver transport and DNSSEC validation. Its visualization traces a concrete stub tuple, cold referrals, router Layer-2 replacement and TTL change, DS/DNSKEY/RRSIG material and distinct SECURE, INSECURE and BOGUS delivery outcomes.

Chapter 65 now separates OSPF adjacency, LSDB version evidence, SPF computation, RIB/FIB installation, next-hop resolution, bidirectional delivery and BGP import/export policy. Its visualization traces concrete Hello/LSA fields, calculated normal and failure paths, kernel/ARP state, router Layer-2 replacement and TTL change, plus an allowed BGP /32 and an offered denied sibling control.

The Chapter 63 audit corrected recovery event ordering and clarified what a cumulative ACK with a later SACK block proves. The Chapter 62 audit keeps data TLS and LIST out of the blocked passive TCP branch.

## Remaining editorial pass

Chapter 65 audit reconciled the worked SPF cost with the lesson theory, distinguished FIB installation from longest-prefix lookup, and corrected the simulation order from Hello and database synchronization through failure LSA, SPF and per-hop Ethernet forwarding.

The Chapter 54 audit aligned the simulation timeline with its reported duration and placed the corrupt echo inside the first batch for both batch sizes. Tamil scenario controls now describe each branch.

| Chapters | Status |
| --- | --- |
| 9 | Complete: IPv6 fixed header, scoped DAD, RA/SLAAC lifetimes, NDP next-hop resolution and routed HTTPS evidence |
| 10 | ICMP, MTU and fragmentation: ICMPv4/v6 Type/Code, PMTU feedback, IPv4 offset/MF arithmetic, IPv6 Packet Too Big and PMTU black-hole diagnosis | Depth complete and validated (CI run #71, commit `7703847`) |
| 11–30 | Foundations and core depth pass pending |

Chapter 9 now separates the fixed IPv6 base header and extension-header chain from link-local scope, per-address DAD, RA prefix flags and three independent lifetimes. Its visualization follows exact Type 133–136 ICMPv6 control messages through SLAAC, next-hop NDP, Layer-2 replacement, Hop Limit change, server decapsulation and HTTP response, with distinct duplicate-address, missing-RA, neighbor-resolution and expired-router branches.

Chapter 8 now treats CIDR as aligned integer intervals, validates parent containment and peer non-overlap, and connects VLSM allocation to real forwarding evidence. Its visualization follows a three-child allocation into longest-prefix route selection, ARP, Layer-2 replacement, TTL change and HTTPS response, with separate overlap rejection, summary-hole loop and RFC 3021 /31 branches.

The Chapter 7 audit aligned the connected route, ARP target and Ethernet destination, and added RFC 1191 for Path MTU Discovery.

Chapter 7 now separates bounded IPv4 parsing, next-protocol demultiplexing, forwarding lifetime/checksum changes, Layer-2 replacement, DF/MTU feedback, fragment offset arithmetic and special-purpose address scope. Its visualization follows exact header values through successful forwarding and response, TTL expiry, DF rejection, three-fragment reassembly and a host-local loopback path.

Chapter 6 now separates SSID/BSSID association evidence, infrastructure 802.11 address roles, VLAN ingress classification, exact 802.1Q tag fields and RSTP loop prevention. Its visualization follows a concrete HTTPS segment through wireless To DS addressing, AP bridging, TPID/TCI insertion, trunk admission, access-tag removal and reverse From DS addressing, with distinct AP-isolation, trunk-membership and Layer-2-loop failures.

Chapter 5 audit corrected the on-link topology and distinguished a teaching pause on conflicting ARP replies from host behavior.

Chapter 4 audit corrected the simulation topology for MAC moves and Layer-2 loops. The moved host is labeled on port 3. The loop narration follows the copy sent through port 2 back into port 3.

Chapter 2 audit added a combined-failure regression: when an oversized packet also expires at the forwarding router, the trace reports Time Exceeded before the egress MTU check. See [RFC 1812 §5.2.1](https://www.rfc-editor.org/rfc/rfc1812.html#section-5.2.1) and [RFC 8200 §3](https://www.rfc-editor.org/rfc/rfc8200.html#section-3).

## Validation contract

Run `node tests-depth.cjs`. For every installed depth record, the validator requires:

- three or more substantial bilingual theory sections;
- two or more worked examples with at least four explicit reasoning steps;
- two or more troubleshooting cases, each with evidence checks, cause, fix and verification;
- three or more exercises with hints and complete solutions;
- Tamil text paired with the English explanation while retaining English technical vocabulary;
- at least 650 English instructional words per chapter;
- matching script inclusion and offline-cache entries.

When all seven depth data assets are present, the same test requires exactly one validated supplement for every chapter ID from 1 through 65.


Chapter 10 supplement adds four bilingual theory sections, two worked cases, two evidence-led investigations and three solved exercises. The lesson visualization traces 192.0.2.10:51514 to 198.51.100.20:443, an egress MTU rejection, ICMPv4 Type 3 Code 4, IPv4 fragment offsets/MF and the IPv6 Packet Too Big branch.
