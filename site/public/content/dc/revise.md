# Cards
- What are the 5 components of a data communication system? :: Message, Sender, Receiver, Transmission Medium, and Protocol.
- What are the 3 criteria for an effective and efficient network? :: **Performance** (transit/response time), **Reliability** (failure frequency/recovery), and **Security** (protection from unauthorized access/damage).
- What are the 3 key elements of a protocol? :: **Syntax** (structure/format), **Semantics** (meaning of each field), and **Timing** (when and how fast to send).
- Give real-world examples of Simplex, Half-Duplex, and Full-Duplex modes. :: Simplex: TV broadcast/keyboard; Half-Duplex: walkie-talkie; Full-Duplex: telephone network.
- How many full-duplex links does a Mesh topology with $n$ nodes require? :: $\frac{n(n-1)}{2}$ dedicated links.
- What are the two types of line configuration? :: **Point-to-point** (dedicated link between 2 devices) and **Multipoint** (1 link shared by $>2$ devices).
- Which OSI layer handles **encryption, decryption, and compression**? :: **Presentation Layer (Layer 6)** (NOT Data Link!).
- Which OSI layer handles **dialog control and synchronization checkpoints**? :: **Session Layer (Layer 5)**.
- Which OSI layer handles **routing and logical (IP) addressing**? :: **Network Layer (Layer 3)**.
- Which OSI layer handles **framing, MAC (physical) addressing, and hop-to-hop error/flow control**? :: **Data Link Layer (Layer 2)**.
- Which OSI layer handles **process-to-process delivery via port numbers**? :: **Transport Layer (Layer 4)** (TCP/UDP).
- What is the size of a **TCP** header vs a **UDP** header? :: TCP: **20–60 bytes**; UDP: **8 bytes** (Source Port, Dest Port, Length, Checksum).
- How do you calculate signal **bandwidth** from $f_{\min}$ and $f_{\max}$? :: $B = f_{\max} - f_{\min}$ (e.g., $5\text{ kHz}$ with $f_{\min} = 52\text{ kHz} \implies f_{\max} = 57\text{ kHz}$).
- What are the 3 causes of transmission impairment? :: **Attenuation** (energy loss over distance), **Distortion** (phase/speed mismatch across frequencies), and **Noise** (thermal, induced, crosstalk, impulse).
- How do you convert $\text{SNR}_{\text{dB}}$ to linear $\text{SNR}$? :: $\text{SNR} = 10^{\text{SNR}_{\text{dB}} / 10}$ (e.g., $20\text{ dB} \implies 100$; $40\text{ dB} \implies 10{,}000$).
- State **Nyquist's noiseless bit rate** formula. :: $C = 2 B \log_2 L\text{ bps}$, where $B$ is bandwidth (Hz) and $L$ is number of signal levels.
- State **Shannon's noisy channel capacity** formula. :: $C = B \log_2(1 + \text{SNR})\text{ bps}$ (independent of signal levels $L$).
- What is the difference between **bit rate** ($N$) and **baud / signal rate** ($S$)? :: Bit rate is bits/sec; baud rate is signal elements/sec ($S = c \cdot N / r$, where $r$ = data bits per signal element).
- What is the **minimum bandwidth** of NRZ vs Manchester vs RZ for bit rate $N$? :: NRZ: $B_{\min} = N/2$; Manchester & RZ: $B_{\min} = N$ (double NRZ due to mid-bit transitions).
- State Forouzan's voltage rule for **Manchester** encoding. :: Mid-bit transition in every bit: **`0`** = High-to-Low ($+V \to -V$), **`1`** = Low-to-High ($-V \to +V$).
- State the rule for **Differential Manchester** encoding. :: Always a mid-bit transition; **`0`** = transition at the **start** of bit interval, **`1`** = **no** transition at bit start.
- How does **Bipolar AMI** encode `0` and `1`? :: `0` = zero volts ($0\text{ V}$); `1` alternates between $+V$ and $-V$ (zero DC component).
- How does **Pseudoternary** differ from **AMI**? :: Exact opposite of AMI: `1` = $0\text{ V}$, while `0` alternates between $+V$ and $-V$.
- What does **B8ZS** scrambling replace? :: Eight consecutive zeros (`00000000`) in AMI are replaced by `000VB0VB` ($V$ = violation, $B$ = bipolar).
- What are the 3 steps of **Pulse Code Modulation (PCM)**? :: **Sampling** (PAM) $\to$ **Quantization** ($L$ levels) $\to$ **Encoding** ($n_b = \log_2 L$ bits per sample).
- State the **Nyquist Sampling Theorem** for analog-to-digital conversion. :: Sampling frequency must satisfy $f_s \ge 2 f_{\max}$ (**twice the highest frequency**, NOT twice bandwidth!).
- What is the formula for **PCM bit rate**? :: $R = f_s \times n_b$ bps (sampling rate $\times$ bits per sample).
- What two distortions occur in **Delta Modulation (DM)**? :: **Slope overload distortion** (step $\delta$ too small for steep rise) and **Granular noise** (step $\delta$ too large on flat signal).
- What do **ASK, FSK, PSK, and QAM** vary on a carrier wave? :: ASK: amplitude; FSK: frequency; PSK: phase; QAM: both **amplitude and phase**.
- What is the equation of **Phase Modulation (PM)**? :: $s(t) = A_c \cos\bigl(2\pi f_c t + k_p m(t)\bigr)$.
- Which multiplexing technique is analog vs digital? :: **FDM** & **WDM** are analog; **TDM** (Synchronous & Statistical) is digital.
- How do **FHSS** and **DSSS** spread spectrum differ? :: **FHSS** hops carrier frequency rapidly using a PN code; **DSSS** multiplies data bits directly with a high-rate chipping sequence.
- What does an **RG number** (RG-58, RG-59, RG-11) identify? :: **Coaxial cable** impedance and physical specifications.
- Compare **Cat 5, Cat 6, and Cat 7** UTP/STP bandwidths. :: Cat 5: $100\text{ MHz}$; Cat 6: $250\text{ MHz}$ (internal spline); Cat 7: $600\text{ MHz}$ (individually shielded S/FTP).
- What is the **radio communication** frequency range (Forouzan)? :: **$3\text{ kHz}$ to $300\text{ GHz}$** (radio waves $3\text{ kHz–}1\text{ GHz}$, microwaves $1\text{–}300\text{ GHz}$).
- How does **Datagram** packet switching differ from **Virtual-Circuit** switching? :: Datagram routes every packet independently (connectionless, out-of-order possible); Virtual-Circuit establishes a logical VCI path first (in-order).
- Which error detection method uses **1 redundant bit** per data unit? :: **VRC** (Vertical Redundancy Check / simple parity check).
- If a CRC divisor has **$n$ bits**, how many redundancy bits are appended? :: **$n - 1$** bits (e.g., 4-bit divisor `1101` adds $3$ CRC bits; $x^4+x+1$ is 5-bit so adds $4$ bits).
- What does a **non-zero remainder** at a CRC receiver indicate? :: An **error occurred** during transmission; the frame is rejected.
- Where are parity bits placed in **Hamming code**? :: At power-of-2 positions: **$1, 2, 4, 8, 16, \dots$**.
- How does a Hamming receiver fix a single-bit error? :: Recompute syndrome $(C_4 C_2 C_1)_2$; its decimal value gives the exact bit position to flip.
- What are the window sizes in **Go-Back-N** vs **Selective-Repeat ARQ** ($m$-bit seq)? :: Go-Back-N: $W_s = 2^m - 1, W_r = 1$; Selective-Repeat: $W_s = W_r = 2^{m-1}$.
- What happens when a frame is lost in **Go-Back-N** vs **Selective-Repeat**? :: Go-Back-N resends the lost frame AND all later frames; Selective-Repeat buffers out-of-order frames and resends **only** the lost frame.
- What is the max throughput of **Pure ALOHA** vs **Slotted ALOHA**? :: Pure ALOHA: $18.4\%$ ($G=0.5$); Slotted ALOHA: $36.8\%$ ($G=1$).
- Why does **Wi-Fi** use **CSMA/CA** instead of **CSMA/CD**? :: Wireless NICs cannot detect collisions while transmitting and suffer from hidden terminals, so 802.11 uses IFS, random backoff, RTS/CTS, and ACKs.

# Cheat
### 1. Must-Know Formulas
- **Bandwidth:** $B = f_{\max} - f_{\min}$
- **Nyquist Bit Rate (Noiseless):** $C = 2 B \log_2 L\text{ bps}$
- **Shannon Capacity (Noisy):** $C = B \log_2(1 + \text{SNR})\text{ bps}$, where $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$
- **Nyquist Sampling (PCM):** $f_s \ge 2 f_{\max}$ (**highest freq**, NOT bandwidth!)
- **PCM Bit Rate:** $R = f_s \cdot n_b$, where $n_b = \log_2 L$
- **Attenuation in dB:** $\text{dB} = 10 \log_{10}(P_2 / P_1)$
- **Mesh links:** $n(n-1)/2$ | **CRC bits added:** $\text{divisor length} - 1$

### 2. Line Coding Quick Table ($N$ = bit rate)
| Scheme | `0` | `1` | $B_{\min}$ | DC? | Sync? |
|---|---|---|---|---|---|
| Unipolar NRZ | $0$ | $+V$ | $N/2$ | Yes | Poor |
| Polar NRZ-L | $+V$ | $-V$ | $N/2$ | Yes | Poor |
| Polar NRZ-I | No inv | Invert | $N/2$ | Yes | On `1`s |
| Polar RZ | $-V \to 0$ | $+V \to 0$ | **$N$** | Low | Good |
| Manchester | $+V \to -V$ | $-V \to +V$ | **$N$** | No | Self-sync |
| Diff. Manchester | Start trans + mid | No start + mid | **$N$** | No | Self-sync |
| Bipolar AMI | $0$ | Alt $\pm V$ | $N/2$ | No | On `1`s |

### 3. OSI Layers & Key Jobs
- **7 Application:** User apps (HTTP, FTP, DNS)
- **6 Presentation:** Translation, **Encryption/Decryption**, Compression
- **5 Session:** Dialog control, **Synchronization checkpoints**
- **4 Transport:** **Port addressing**, Segmentation, End-to-end flow/error (TCP 20B / UDP 8B)
- **3 Network:** **IP (logical) addressing**, **Routing**
- **2 Data Link:** **Framing**, **MAC (physical) addressing**, Hop-to-hop flow/error/access
- **1 Physical:** Raw bits, voltage levels, connectors

### 4. Error Control & Multiple Access Cheat
- **Even Parity:** Append `1` if count of `1`s is odd, else `0`.
- **CRC:** Append $r$ zeros ($r = \text{deg } G$), XOR-divide by $G$; receiver checks remainder $== 0$.
- **Hamming (7,4):** Parity at `1, 2, 4` (`P1: 1,3,5,7`, `P2: 2,3,6,7`, `P4: 4,5,6,7`). Syndrome $(C_4 C_2 C_1)_2$ = error position.
- **ARQ:** Stop-and-Wait ($1,1$), Go-Back-N ($2^m-1, 1$), Selective-Repeat ($2^{m-1}, 2^{m-1}$).
- **ALOHA:** Pure $S_{\max} = 18.4\%$ ($2T_{\text{fr}}$); Slotted $S_{\max} = 36.8\%$ ($T_{\text{fr}}$).

# Quiz
## Which OSI layer is responsible for encryption and decryption of data?
- [ ] Physical Layer
- [ ] Data Link Layer
- [x] Presentation Layer
- [ ] Session Layer
> The Presentation Layer (Layer 6) performs translation, encryption/decryption, and compression.

## A television broadcast is an example of which transmission mode?
- [x] Simplex
- [ ] Half-duplex
- [ ] Full-duplex
- [ ] Isochronous
> TV broadcast is strictly unidirectional from broadcaster to viewers.

## If a noiseless channel has bandwidth $B = 4\text{ kHz}$ and $L = 8$ signal levels, what is its Nyquist bit rate?
- [ ] $8\text{ kbps}$
- [ ] $12\text{ kbps}$
- [x] $24\text{ kbps}$
- [ ] $32\text{ kbps}$
> $C = 2 B \log_2 L = 2 \times 4000 \times \log_2(8) = 8000 \times 3 = 24{,}000\text{ bps}$.

## What is the linear $\text{SNR}$ corresponding to $\text{SNR}_{\text{dB}} = 30\text{ dB}$?
- [ ] $30$
- [ ] $100$
- [x] $1000$
- [ ] $10{,}000$
> $\text{SNR} = 10^{30/10} = 10^3 = 1000$.

## Which line coding scheme doubles the minimum bandwidth compared to NRZ?
- [ ] NRZ-I
- [ ] Bipolar AMI
- [x] Manchester
- [ ] Pseudoternary
> Manchester has a mid-bit transition in every bit ($r = 1/2$), giving $B_{\min} = N$ vs $N/2$ for NRZ.

## In Differential Manchester encoding, what represents a binary `0`?
- [ ] No transition at bit start and no mid-bit transition
- [x] A transition at the start of the bit interval (plus mid-bit transition)
- [ ] Only a mid-bit transition with no start transition
- [ ] Constant $0\text{ V}$ level
> Differential Manchester always transitions mid-bit; a start-of-bit transition encodes `0`, and no start transition encodes `1`.

## According to Nyquist's sampling theorem, the minimum sampling rate for a signal with frequencies $300\text{ Hz}$ to $3400\text{ Hz}$ is:
- [ ] $3100\text{ Hz}$
- [ ] $6200\text{ Hz}$
- [x] $6800\text{ Hz}$
- [ ] $3400\text{ Hz}$
> Nyquist sampling rate is $2 f_{\max} = 2 \times 3400 = 6800\text{ samples/s}$.

## Which multiplexing technique transmits analog signals by dividing channel bandwidth into frequency bands?
- [x] FDM
- [ ] Synchronous TDM
- [ ] Statistical TDM
- [ ] Packet switching
> Frequency-Division Multiplexing (FDM) combines analog signals across separate carrier frequency bands.

## What does an RG number (such as RG-59 or RG-58) describe?
- [ ] Twisted-pair category
- [x] Coaxial cable specifications
- [ ] Optical fiber core diameter
- [ ] Wireless channel number
> Radio Government (RG) numbers designate standard coaxial cable impedances and dimensions.

## Which UTP/STP cable category supports up to $600\text{ MHz}$ bandwidth with individual pair shielding (S/FTP)?
- [ ] Category 5
- [ ] Category 6
- [x] Category 7
- [ ] Category 3
> Cat 7 provides $600\text{ MHz}$ bandwidth using individually shielded twisted pairs plus an overall shield.

## Which error detection method adds only a single redundant parity bit per data unit?
- [x] VRC (Simple Parity)
- [ ] CRC
- [ ] Checksum
- [ ] Hamming (7,4)
> Vertical Redundancy Check (VRC) appends one parity bit per data unit.

## If a data frame uses CRC with a $5$-bit divisor ($x^4 + x + 1$), how many CRC redundancy bits are appended?
- [ ] $5$
- [x] $4$
- [ ] $3$
- [ ] $1$
> A divisor of length $n$ bits (degree $n-1$) appends $n - 1 = 4$ redundant bits.

## At the receiver, a CRC division remainder of `010` means:
- [ ] No error occurred
- [x] At least one bit error occurred
- [ ] Two bits were swapped safely
- [ ] The divisor must be inverted
> Any non-zero remainder in CRC checking indicates transmission error(s).

## In Hamming code, parity bits are placed at which 1-based bit positions?
- [ ] $1, 2, 3, 4$
- [ ] $2, 4, 6, 8$
- [x] $1, 2, 4, 8$
- [ ] $1, 3, 5, 7$
> Parity bits occupy powers of two ($2^0, 2^1, 2^2, 2^3, \dots$).

## In Hamming (7,4), if the receiver syndrome is $(C_4 C_2 C_1)_2 = 101_2$, which bit position has the error?
- [ ] Position 1
- [ ] Position 3
- [x] Position 5
- [ ] Position 7
> $(101)_2 = 4 + 1 = 5$, pointing directly to position 5.

## Which ARQ protocol buffers valid out-of-order frames and retransmits ONLY the damaged/lost frame?
- [ ] Stop-and-Wait ARQ
- [ ] Go-Back-N ARQ
- [x] Selective-Repeat (Selective-Reject) ARQ
- [ ] Pure ALOHA
> Selective-Repeat ARQ uses receiver buffering ($W_r = 2^{m-1}$) and NAKs to retransmit only missing frames.

## What is the size of a standard UDP header?
- [ ] $20\text{ bytes}$
- [ ] $4\text{ bytes}$
- [x] $8\text{ bytes}$
- [ ] $16\text{ bytes}$
> UDP headers contain four 16-bit fields (Src Port, Dst Port, Length, Checksum) totaling 8 bytes.

## Which switching technique routes every packet independently and can deliver packets out of order?
- [ ] Circuit switching
- [x] Datagram packet switching
- [ ] Virtual-circuit switching
- [ ] FDM
> Datagram packet switching is connectionless; each packet is routed individually via routing tables.

## What is the maximum theoretical efficiency of Pure ALOHA vs Slotted ALOHA?
- [ ] $36.8\%$ vs $18.4\%$
- [x] $18.4\%$ vs $36.8\%$
- [ ] $50\%$ vs $100\%$
- [ ] $25\%$ vs $50\%$
> Pure ALOHA peaks at $1/(2e) \approx 18.4\%$ and Slotted ALOHA peaks at $1/e \approx 36.8\%$.

## Which digital-to-analog modulation varies BOTH carrier amplitude and phase simultaneously?
- [ ] ASK
- [ ] FSK
- [ ] BPSK
- [x] QAM
> Quadrature Amplitude Modulation (QAM) combines ASK and PSK to encode multiple bits per symbol.

## If a signal has bandwidth $5\text{ kHz}$ and lowest frequency $52\text{ kHz}$, what is its highest frequency?
- [ ] $47\text{ kHz}$
- [ ] $10\text{ kHz}$
- [x] $57\text{ kHz}$
- [ ] $52\text{ kHz}$
> $f_{\max} = f_{\min} + B = 52 + 5 = 57\text{ kHz}$.

## Which transmission impairment is caused by different frequency components traveling at different speeds?
- [ ] Attenuation
- [x] Distortion
- [ ] Thermal noise
- [ ] Crosstalk
> Distortion alters composite waveform shape due to phase/delay differences across frequencies.

## Which serial transmission technique frames each byte with start and stop bits?
- [x] Asynchronous transmission
- [ ] Synchronous transmission
- [ ] Isochronous transmission
- [ ] Manchester encoding
> Asynchronous transmission sends byte-by-byte framed by a `0` start bit and `1` stop bit(s).

## Which protocol in IEEE 802.11 Wi-Fi avoids collisions using IFS, random backoff, and RTS/CTS?
- [ ] CSMA/CD
- [x] CSMA/CA
- [ ] Pure ALOHA
- [ ] HDLC
> Wireless LANs use CSMA/CA (Collision Avoidance) rather than CSMA/CD.

# Diffs
## Analog Signal vs Digital Signal
| Point | Analog Signal | Digital Signal |
|---|---|---|
| Waveform | Continuous in amplitude and time | Discrete finite voltage levels |
| Values | Infinitely many possible levels | Finite set (e.g., 2 levels: `0` and `1`) |
| Noise tolerance | Degrades cumulatively; amplified with noise | High; regenerable cleanly by repeaters |
| Examples | Human voice, sine wave | Binary square wave in computers |

## Time-Domain vs Frequency-Domain Representation
| Point | Time-Domain | Frequency-Domain |
|---|---|---|
| Axes | Amplitude ($y$) vs Time ($x$) | Peak Amplitude ($y$) vs Frequency ($x$) |
| Primary insight | Instantaneous signal shape & phase | Component frequencies & bandwidth |
| Bandwidth reading | Not directly visible | Directly $f_{\max} - f_{\min}$ |
| Composite wave | Single complex wavy sum | Set of vertical spikes / spectrum |

## Synchronous vs Asynchronous Serial Transmission
| Point | Asynchronous | Synchronous |
|---|---|---|
| Framing | Byte-by-byte with start & stop bits | Continuous multi-byte frames |
| Gaps between units | Irregular idle gaps | Zero gaps (shared clock/preamble) |
| Overhead | High ($\ge 2$ bits per 8 data bits) | Low (frame header/trailer only) |
| Typical use | Keyboards, UART serial consoles | High-speed network links |

## FDM vs TDM Multiplexing
| Point | FDM (Frequency-Division) | TDM (Time-Division) |
|---|---|---|
| Signal type | Analog signals | Digital signals |
| Resource shared | Channel frequency spectrum | Channel time slots |
| Separation guard | Guard bands required | Time synchronization / framing bits |
| Hardware complexity | Analog filters & modulators | Simpler digital switches |

## Circuit Switching vs Datagram Packet Switching
| Point | Circuit Switching | Datagram Packet Switching |
|---|---|---|
| Connection setup | Mandatory 3 phases (Setup, Transfer, Teardown) | Connectionless (no setup) |
| Bandwidth allocation | Dedicated fixed path (wasted if idle) | Shared dynamically (statistical multiplexing) |
| Packet order | Always in order (continuous stream) | May take different paths & arrive out of order |
| Header overhead | None during data phase | Full destination address in every packet |

## Guided Media vs Unguided Media
| Point | Guided Media | Unguided Media |
|---|---|---|
| Physical path | Solid wire/waveguide (copper, glass) | Free space / air |
| Examples | Twisted-pair, Coaxial, Optical fiber | Radio, Microwave, Infrared |
| Security & EMI | Higher security; fiber immune to EMI | Prone to eavesdropping & interference |
| Installation | Requires physical cabling | Flexible, covers mobile & remote nodes |

## OSI Model vs TCP/IP Model
| Point | OSI Model | TCP/IP (Internet) Model |
|---|---|---|
| Layers | 7 layers | 5 layers (or 4 in RFC view) |
| Session & Presentation | Explicit separate layers (L5, L6) | Merged into Application layer |
| Origin | ISO theoretical reference standard | Practical ARPANET/Internet protocols |
| Network layer mode | Connectionless & connection-oriented | Connectionless (IP) |

## TCP vs UDP
| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Reliable (ACKs, retransmissions, ordering) | Unreliable, best-effort |
| Header size | $20\text{–}60\text{ bytes}$ | $8\text{ bytes}$ |
| Speed & Use cases | Higher overhead; HTTP, FTP, SMTP | Very low latency; DNS, VoIP, live streaming |

## Go-Back-N ARQ vs Selective-Repeat ARQ
| Point | Go-Back-N ARQ | Selective-Repeat ARQ |
|---|---|---|
| Window sizes ($m$-bit seq) | $W_s = 2^m - 1,\; W_r = 1$ | $W_s = 2^{m-1},\; W_r = 2^{m-1}$ |
| Out-of-order frames | Discarded at receiver | Accepted & buffered at receiver |
| On single lost frame | Resends lost + all subsequent frames | Resends **only** the lost frame |
| Link efficiency / complexity | Simpler receiver, wastes bandwidth on noisy links | High efficiency, complex sorting buffer |

## CSMA/CD vs CSMA/CA
| Point | CSMA/CD | CSMA/CA |
|---|---|---|
| Medium | Wired LAN (IEEE 802.3 Ethernet) | Wireless LAN (IEEE 802.11 Wi-Fi) |
| Collision handling | Detects collision during transmission & aborts | Avoids collision beforehand (cannot listen while sending) |
| Key mechanisms | Jam signal, binary exponential backoff | IFS, contention window, RTS/CTS, link ACKs |
| Hidden terminal issue | Not applicable | Solved via RTS/CTS handshake |
