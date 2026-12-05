> Note: ECUCTO1 (Data Communication) is not in the official syllabus file; this 5-unit Forouzan-style syllabus map is built from past papers.

# Unit 1 | Fundamentals, Network Models & Topologies

## t-dc-basics | Data Communication Components, Modes & Topologies | sims:
**Data communication** is the exchange of data between two devices over a transmission medium (wired or wireless).

### Five Components & Three Network Criteria
- **Five Components:** (1) **Message** (text, numbers, audio, video), (2) **Sender** (transmitter), (3) **Receiver**, (4) **Transmission Medium** (twisted-pair, fiber, air), and (5) **Protocol** (a set of rules governing communication—*syntax, semantics, timing*).
- **Three Network Criteria:**
  1. **Performance** (transit time & response time; throughput & delay).
  2. **Reliability** (frequency of failure, recovery time, robustness).
  3. **Security** (protecting data from unauthorized access/damage).

### Transmission Modes & Line Configurations
- **Simplex:** Unidirectional; only one device transmits (e.g., TV broadcast, keyboard).
- **Half-Duplex:** Both transmit and receive, but **not simultaneously** (e.g., walkie-talkie).
- **Full-Duplex:** Both transmit and receive **simultaneously** (e.g., telephone call).
- **Line Configuration:** **Point-to-point** (dedicated link between 2 devices) vs **Multipoint / Multidrop** (single link shared by $>2$ devices).

### Network Topologies & Network Categories
- **Mesh:** Every device has $n(n-1)/2$ dedicated links; fault-tolerant, expensive cabling.
- **Star:** Devices connect to a central hub/switch; easy fault isolation, single point of failure (hub).
- **Bus:** Single backbone cable with taps/drop lines; cheap, backbone break downs whole network.
- **Ring:** Closed loop passing tokens point-to-point; easy installation, one break disables loop (unless dual ring).
- **Categories:** **LAN** (local office/campus, e.g., Ethernet/Wi-Fi), **MAN** (city-wide), **WAN** (country/global).

### Hinglish
Data communication ke 5 pillars yaad rakho: Message, Sender, Receiver, Medium, aur Protocol (bina rules ke baat samajh nahi aati!). Simplex ek-tarfa rasta hai (TV), Half-duplex ek-lane bridge (walkie-talkie), aur Full-duplex do-lane highway (phone call). Topologies mein Mesh sabse mehenga par sabse safe hai ($n(n-1)/2$ links)!

### Exam answer
**1. Five Components of Data Communication:**
1. **Message:** Information to be communicated.
2. **Sender:** Device that sends the message.
3. **Receiver:** Device that receives the message.
4. **Medium:** Physical path carrying the signal.
5. **Protocol:** Agreed rules governing data exchange (syntax, semantics, timing).

**2. Network Criteria:** Performance (throughput/delay), Reliability (uptime/recovery), Security (confidentiality/integrity).

**3. Modes:** Simplex (one-way), Half-duplex (both ways, one at a time), Full-duplex (both ways simultaneously).

**4. Four Basic Topologies:**
```text
Mesh: all pairs linked   Star: nodes -> [Hub]
Bus:  --o--o--o--        Ring: o -> o -> o -> (back)
```
| Topology | Key Advantage |
|---|---|
| Mesh | High privacy, dedicated links, single link failure doesn't stop network |
| Star | Easy to install/reconfigure; single cable fault affects only one node |
| Bus | Least cabling cost; easy to extend |
| Ring | Uniform access, simple unidirectional repeaters |

## t-osi-tcpip | OSI Reference Model & TCP/IP Protocol Suite | sims:
Layered network architectures break complex communication into modular layers where each layer provides services to the layer above and uses the layer below.

### The 7-Layer OSI Model (Forouzan)
1. **Physical Layer (L1):** Transmits raw bit streams over physical media; defines voltage levels, bit rate, connectors, and topology.
2. **Data Link Layer (L2):** **Framing**, **physical (MAC) addressing**, **flow control**, **error control**, and **access control** (node-to-node delivery).
3. **Network Layer (L3):** **Logical (IP) addressing** and **routing** packets from source host to destination host across multiple networks.
4. **Transport Layer (L4):** **Process-to-process delivery** via **port addressing**, segmentation/reassembly, connection control (TCP), flow & error control end-to-end.
5. **Session Layer (L5):** **Dialog control** (half/full-duplex turns) and **synchronization** (inserting checkpoints in long transfers).
6. **Presentation Layer (L6):** **Translation** (character encoding), **encryption/decryption**, and **compression**.
7. **Application Layer (L7):** User/program network interface (HTTP, SMTP, FTP, DNS).

### TCP/IP (Internet) Model & TCP/UDP Formats
TCP/IP maps into 5 layers: **Physical, Data Link, Network (IP), Transport (TCP/UDP), Application**.
- **TCP Header (20–60 bytes):** Reliable, connection-oriented byte stream (Source/Dest Port 16b, Seq/Ack Num 32b, HLEN 4b, Flags SYN/ACK/FIN/RST, Window Size 16b, Checksum 16b, Urgent Ptr 16b).
- **UDP Header (8 bytes):** Connectionless, unreliable, low-overhead datagram (Source Port 16b, Dest Port 16b, Total Length 16b, Checksum 16b).

### Hinglish
OSI ke 7 layers yaad rakhne ka classic trick: **"Please Do Not Throw Sausage Pizza Away"** (Physical, Data Link, Network, Transport, Session, Presentation, Application). Exam ke top traps: **Encryption/Decryption Presentation Layer** mein hoti hai (Data Link mein nahi!), **Routing Network Layer** karta hai, aur **TCP header 20 bytes** jabki **UDP header sirf 8 bytes** ka hota hai!

### Exam answer
**OSI Model:** A 7-layer ISO standard architecture separating network communication tasks.
- **L7 Application:** User services (HTTP, FTP, DNS).
- **L6 Presentation:** Translation, encryption/decryption, compression.
- **L5 Session:** Dialog control and synchronization checkpoints.
- **L4 Transport:** Port addressing, segmentation, end-to-end flow/error control (TCP/UDP).
- **L3 Network:** Logical (IP) addressing and packet routing.
- **L2 Data Link:** Framing, physical (MAC) addressing, hop-to-hop error/flow/access control.
- **L1 Physical:** Bits to electrical/optical signals, transmission rate, medium interface.

**TCP vs UDP Datagram Header Formats:**
```text
TCP Header (20+ bytes)
+-----------------+-----------------+
|  Src Port (16)  |  Dst Port (16)  |
+-----------------+-----------------+
|       Sequence Number (32)        |
+-----------------------------------+
|    Acknowledgement Number (32)    |
+-----+------+------+---------------+
|HLEN | Resv |Flags |Window Size(16)|
+-----+------+------+---------------+
|  Checksum (16)  | Urgent Ptr (16) |
+-----------------+-----------------+

UDP Header (8 bytes)
+-----------------+-----------------+
|  Src Port (16)  |  Dst Port (16)  |
+-----------------+-----------------+
| Total Len (16)  |  Checksum (16)  |
+-----------------+-----------------+
|           Payload Data            |
+-----------------------------------+
```

# Unit 2 | Signals, Transmission Impairments & Channel Capacity

## t-signals | Analog & Digital Signals, Domains, Bit Rate & Serial Transmission | sims:
Data must be transformed into electromagnetic **signals** to travel over transmission media.

### Analog vs Digital Signals & Signal Parameters
- **Analog Signal:** Continuous waveform with infinitely many values over time (e.g., voice, sine wave $s(t) = A\sin(2\pi f t + \phi)$).
- **Digital Signal:** Discrete waveform taking a finite number of defined voltage/amplitude levels (e.g., 0 and +5 V).
- **Time Domain vs Frequency Domain:**
  - *Time-domain plot* shows instantaneous **amplitude vs time**.
  - *Frequency-domain plot* shows peak **amplitude vs frequency** (derived via Fourier analysis); clearly reveals **bandwidth**.
- **Bandwidth ($B$):** Difference between highest and lowest frequencies contained in a composite signal:
  $$B = f_{\max} - f_{\min}$$
- **Bit Rate ($R$):** Number of bits transmitted per second (bps). **Bit length** $= \text{propagation speed} \times \text{bit duration}$.

### Serial Transmission Techniques
In serial transmission (1 bit at a time over one wire), there are three techniques:
1. **Asynchronous:** Sends 1 byte at a time framed by **start bit (0)** and **stop bit(s) (1)** with variable gaps between bytes; cheap, higher framing overhead.
2. **Synchronous:** Sends continuous bit streams grouped into large **frames** using a shared clock/preamble; high speed, low overhead.
3. **Isochronous:** Guarantees fixed, uniform delay/jitter for real-time audio and video streams.

### Hinglish
Time domain matlab waveform ko second-by-second dekhna (amplitude vs time), aur frequency domain matlab us waveform ke andar kaun-kaun si frequencies chhupi hain (amplitude vs frequency)! Bandwidth bas `f_high - f_low` hoti hai. Aur serial transmission mein: Async mein start/stop bit lagta hai, Sync mein bina gap ke lagatar frames jaate hain, aur Isochronous real-time video/audio ke liye constant delay rakhta hai!

### Exam answer
**1. Analog vs Digital Signals:**
| Feature | Analog Signal | Digital Signal |
|---|---|---|
| Nature | Continuous amplitude & time | Discrete finite levels |
| Noise immunity | Lower (noise accumulates) | Higher (regenerable) |
| Representation | Sine/composite waves | Square pulses |

**2. Time-Domain vs Frequency-Domain:**
- **Time-domain:** Plots amplitude against time $s(t)$; shows signal shape.
- **Frequency-domain:** Plots peak amplitude against frequency $S(f)$; directly displays component frequencies and **bandwidth** $B = f_{\max} - f_{\min}$.

**3. Bit Rate:** Number of bits sent in one second (bps).

**4. Serial Transmission Techniques:**
- **Asynchronous:** Byte-by-byte with start/stop bits and idle gaps.
- **Synchronous:** Continuous block/frame transfer synchronized by a clock.
- **Isochronous:** Fixed inter-frame timing for real-time multimedia.

## t-impairments-capacity | Transmission Impairments, Nyquist & Shannon Capacity | sims: capacity?B=3000&snr=3162&L=4
Real transmission media are imperfect and introduce **impairments** while physical physics limits maximum channel data rate.

### Three Causes of Transmission Impairment
1. **Attenuation:** Loss of signal energy over distance due to medium resistance. Measured in decibels: $\text{dB} = 10\log_{10}(P_2 / P_1)$. Countered using **amplifiers** (analog) or **repeaters** (digital).
2. **Distortion:** Change in the **shape** of a composite signal because different frequency components travel at different propagation speeds and arrive out of phase.
3. **Noise:** Unwanted random signals added to the desired signal—**thermal noise** (electron agitation), **induced noise** (motors/appliances), **crosstalk** (adjacent wire coupling), and **impulse noise** (lightning/power spikes).
- **Signal-to-Noise Ratio (SNR):** $\text{SNR} = \frac{\text{Average Signal Power}}{\text{Average Noise Power}}$, and in decibels:
  $$\text{SNR}_{\text{dB}} = 10 \log_{10}(\text{SNR}) \iff \text{SNR} = 10^{\text{SNR}_{\text{dB}} / 10}$$

### Channel Capacity: Nyquist vs Shannon
- **Nyquist Bit Rate (Noiseless Channel):** Depends on bandwidth $B$ (Hz) and number of discrete signal levels $L$:
  $$C_{\text{Nyquist}} = 2 B \log_2 L \quad (\text{bps})$$
- **Shannon Capacity (Noisy Channel):** Theoretical upper bound independent of $L$:
  $$C_{\text{Shannon}} = B \log_2(1 + \text{SNR}) \quad (\text{bps})$$
  **Worked Check:** For $B = 3000\text{ Hz}$, $L = 4$ (noiseless): $C = 2(3000)\log_2(4) = 12{,}000\text{ bps}$. For $\text{SNR}_{\text{dB}} = 20\text{ dB} \implies \text{SNR} = 10^2 = 100$ and $B = 1\text{ MHz}$: $C = 10^6 \log_2(101) \approx 6.658\text{ Mbps}$.

### Hinglish
Signal ko raste mein 3 dushman milte hain: **Attenuation** (signal kamzor padna—amplifier lagao), **Distortion** (alag frequencies alag speed se pahunchne ke karan shape bigadna), aur **Noise** (bahar ka shor)! Capacity ke do formula exam mein pakka aate hain: noiseless ho aur levels $L$ diye hon toh **Nyquist** ($2B\log_2 L$), aur SNR diya ho toh **Shannon** ($B\log_2(1+\text{SNR})$)—dhyan rakhna agar $\text{SNR}_{\text{dB}}$ diya hai toh pehle $10^{\text{dB}/10}$ karke normal SNR nikalna!

### Exam answer
**1. Three Transmission Impairments:**
- **Attenuation:** Signal power loss with distance; fixed by amplifiers/repeaters.
- **Distortion:** Signal waveform alteration due to varying propagation speeds of frequency components.
- **Noise:** Unwanted external/internal energy (thermal, induced, crosstalk, impulse) corrupting bits.

**2. Channel Capacity Formulas:**
- **Nyquist Theorem (Noiseless):**
  $$C = 2 B \log_2 L \quad (\text{bps})$$
  where $B$ is bandwidth (Hz) and $L$ is number of signal levels.
- **Shannon Theorem (Noisy):**
  $$C = B \log_2(1 + \text{SNR}) \quad (\text{bps}), \qquad \text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$$

**Example:** $B = 20\text{ kHz}$, $\text{SNR}_{\text{dB}} = 40 \implies \text{SNR} = 10^4 = 10{,}000 \implies C = 20{,}000 \times \log_2(10001) \approx 265.76\text{ kbps}$.

# Unit 3 | Digital & Analog Transmission, Modulation & Multiplexing

## t-line-coding | Line Coding, Block Coding & Scrambling | sims: linecode?code=nrzl&bits=01001110 ; linecode?code=nrzi&bits=01001110 ; linecode?code=rz&bits=01001110 ; linecode?code=manchester&bits=01100110 ; linecode?code=dmanchester&bits=01100110 ; linecode?code=ami&bits=01001110 ; linecode?code=pseudo&bits=01001110
**Line coding** converts binary data bits into digital signal elements for baseband transmission.

### Characteristics of Line Coding
- **Data Rate ($N$, bps) vs Signal/Baud Rate ($S$, baud):** $S = c \cdot N \cdot \frac{1}{r}$, where $r$ = data elements per signal element and $c$ = case factor (usually $\frac{1}{2}$ average).
- **Desirable properties:** No **DC component** (passes through transformers), **self-synchronization** (transitions prevent clock drift), **baseline wandering** resistance, and low **bandwidth**.

### Line Coding Schemes (Forouzan Classification)
1. **Unipolar NRZ:** `1` $= +V$, `0` $= 0$. High DC component, no sync on long runs.
2. **Polar NRZ-L (Level):** `0` $= +V$, `1` $= -V$ (or vice versa). Minimum bandwidth $B_{\min} = N/2$.
3. **Polar NRZ-I (Invert):** `1` causes inversion; `0` means no transition.
4. **Polar RZ (Return-to-Zero):** Each bit transitions to `0` at mid-bit (`1`: $+V \to 0$, `0`: $-V \to 0$). Self-sync, **doubles bandwidth** ($B_{\min} = N$) because 2 signal elements encode 1 bit ($r = 1/2$).
5. **Biphase Manchester:** Mid-bit transition always occurs (`0`: high-to-low, `1`: low-to-high in IEEE 802.3; Forouzan uses `0`: $+V \to -V$, `1`: $-V \to +V$). No DC, self-sync, $B_{\min} = N$ (double NRZ).
6. **Differential Manchester:** Mid-bit transition always occurs for sync; **bit `0`** has an extra transition at the start of the bit, **bit `1`** has no start transition.
7. **Bipolar AMI & Pseudoternary:** Uses 3 levels ($+V, 0, -V$). **AMI**: `0` $= 0$, `1` alternates $+V$ and $-V$. **Pseudoternary**: `1` $= 0$, `0` alternates $+V$ and $-V$. Zero DC component.

### Block Coding & Scrambling
- **Block Coding ($m\text{B}/n\text{B}$):** e.g., **4B/5B** maps 4-bit groups into 5-bit codes before NRZ-I so long runs of zeros never occur (20% bandwidth penalty).
- **Scrambling:** Replaces long zero sequences in AMI without adding extra bits: **B8ZS** replaces 8 consecutive zeros (`00000000`) with `000VB0VB` ($V$ = violation, $B$ = bipolar); **HDB3** replaces 4 consecutive zeros with `000V` or `B00V` to preserve DC balance.

### Hinglish
Line coding mein teen families hain: **Unipolar** (ek hi side voltage), **Polar** (`+V` aur `-V`), aur **Bipolar** (`+V, 0, -V` alternating). Bandwidth ka golden rule: **NRZ** mein $B_{\min} = N/2$, par **RZ** aur **Manchester** mein har bit ke beech mid-transition hota hai isliye **bandwidth double ($B_{\min} = N$)** lagti hai! Manchester aur Differential Manchester ka difference: Manchester mein `0`/`1` mid-transition ki direction se decide hota hai, jabki Differential Manchester mein bit **start** pe transition ho toh `0`, na ho toh `1`!

### Exam answer
**Line Coding:** Mapping a sequence of bits onto digital voltage pulses for transmission.

**Characteristics:** Signal rate ($S = c \cdot N / r$), minimum bandwidth, absence of DC component, self-synchronization, and error detection capability.

**Classification & Rules:**
| Category | Scheme | Voltage Rule | $B_{\min}$ |
|---|---|---|---|
| Unipolar | NRZ | `1`=$+V$, `0`=$0$ | $N/2$ |
| Polar | NRZ-L | `0`=$+V$, `1`=$-V$ | $N/2$ |
| Polar | NRZ-I | `1`=invert, `0`=no change | $N/2$ |
| Polar | RZ | $+V \to 0$ (`1`), $-V \to 0$ (`0`) | $N$ |
| Biphase | Manchester | Mid-bit: `0`=$+V \to -V$, `1`=$-V \to +V$ | $N$ |
| Biphase | Diff. Manchester | Always mid-bit; start transition=`0`, none=`1` | $N$ |
| Bipolar | AMI | `0`=$0$, `1`=alternating $\pm V$ | $N/2$ |
| Bipolar | Pseudoternary | `1`=$0$, `0`=alternating $\pm V$ | $N/2$ |

**Block Coding & Scrambling:** 4B/5B prevents long 0-runs before NRZ-I; B8ZS (8 zeros $\to$ `000VB0VB`) and HDB3 (4 zeros $\to$ `000V`/`B00V`) maintain synchronization in AMI without increasing bit rate.

## t-pcm-dm | Analog-to-Digital: Sampling, PCM & Delta Modulation | sims: capacity?B=4000&snr=1023&L=256 ; numsys?n=45&from=10
**Pulse Code Modulation (PCM)** converts an analog signal (e.g., human voice) into a digital bit stream in three stages: **Sampling → Quantization → Encoding**.

### 1. Sampling & Nyquist Theorem
- **Sampling (PAM):** Measures analog amplitude every $T_s$ seconds ($f_s = 1/T_s$).
- **Nyquist Sampling Theorem:** To reconstruct a signal without aliasing, the sampling rate must be at least **twice the highest frequency** of the signal:
  $$f_s \ge 2 f_{\max}$$
  *(For a bandpass voice signal 400 Hz – 4400 Hz, $f_{\max} = 4400\text{ Hz} \implies f_s = 8800\text{ samples/s}$; standard PSTN voice 0–4 kHz uses $f_s = 8000\text{ samples/s}$.)*

### 2. Quantization & 3. Encoding
- **Quantization:** Divides the amplitude range $(V_{\max} - V_{\min})$ into $L$ uniform levels with step size $\Delta = \frac{V_{\max} - V_{\min}}{L}$ and rounds each sample to the nearest level (introducing quantization error $\pm \Delta/2$).
- **Encoding:** Assigns $n_b = \log_2 L$ bits per sample.
- **PCM Bit Rate:**
  $$R_{\text{PCM}} = f_s \times n_b \quad (\text{bps})$$
- **Quantization SNR:** $\text{SNR}_{\text{dB}} = 6.02\,n_b + 1.76\text{ dB}$.

### Delta Modulation (DM)
Instead of sending an $n_b$-bit code per sample, **Delta Modulation** sends only **1 bit per sample**: `1` if the signal rose by $+\delta$, or `0` if it fell by $-\delta$ compared to the previous staircase approximation. Simpler hardware, but suffers from **slope overload distortion** (when $\delta$ is too small for steep signals) and **granular noise** (when $\delta$ is too large for flat signals).

### Hinglish
Analog ko digital mein badalne ke 3 step hain—**Sampling (kaato), Quantization (round-off karo), Encoding (binary mein likho)**! Sabse common exam trap: Nyquist sampling rate $2 \times f_{\max}$ hota hai (**highest frequency** ka double, bandwidth ka nahi!). Aur PCM bit rate nikalne ke liye bas `sampling rate × bits per sample` multiply kar do!

### Exam answer
**Pulse Code Modulation (PCM):** Converts analog signals to digital data via three steps:
```text
Analog -> [Sampling] -> [Quantization] -> [Encoder] -> Bits
            (PAM)         (L levels)      (nb=log2 L)
```
1. **Sampling:** Samples the analog signal at rate $f_s \ge 2 f_{\max}$ (**Nyquist Theorem**).
2. **Quantization:** Maps continuous sample amplitudes to $L$ discrete levels with step size $\Delta = (V_{\max}-V_{\min})/L$.
3. **Encoding:** Represents each quantized level as $n_b = \log_2 L$ bits, giving bit rate $R = f_s \cdot n_b$.

**Delta Modulation (DM):** Outputs 1 bit per sample indicating whether the signal increased (`1`) or decreased (`0`) by step $\delta$; simpler than PCM but prone to slope overload and granular noise.

## t-modulation-mux | Modulation (ASK/FSK/PSK/QAM/PM), Multiplexing & Spread Spectrum | sims:
### Digital-to-Analog Modulation (Passband)
Modulation alters a high-frequency carrier $s(t) = A\cos(2\pi f_c t + \phi)$ to carry digital data:
- **ASK (Amplitude Shift Keying):** Binary `1` = carrier amplitude $A$, `0` = amplitude $0$ (OOK). Simple, low noise immunity; $B = (1+d)S$.
- **FSK (Frequency Shift Keying):** Uses two carrier frequencies $f_1$ (`1`) and $f_2$ (`0`). Better noise immunity; wider bandwidth $B = (1+d)S + 2\Delta f$.
- **PSK (Phase Shift Keying):** Shifts carrier phase (BPSK: $0^\circ$ for `1`, $180^\circ$ for `0`; QPSK: 2 bits/symbol using 4 phases). High noise immunity, compact bandwidth.
- **QAM (Quadrature Amplitude Modulation):** Combines **ASK + PSK** (varying both amplitude and phase, e.g., 16-QAM sends 4 bits per baud).

### Analog-to-Analog: Phase Modulation (PM)
In **Phase Modulation (PM)**, the phase $\phi(t)$ of the carrier varies linearly with the instantaneous amplitude of the analog modulating message $m(t)$:
$$s(t) = A_c \cos\bigl(2\pi f_c t + k_p m(t)\bigr)$$
where $k_p$ is phase sensitivity. Closely related to FM (bandwidth given by Carson's rule $B \approx 2(\beta + 1)f_m$); offers strong noise immunity over AM.

### Multiplexing & Spread Spectrum
- **Multiplexing** combines $n$ signals onto one shared high-bandwidth link using a MUX/DEMUX:
  - **FDM (Frequency-Division):** Analog; divides link bandwidth into separate frequency guard-banded channels.
  - **WDM (Wavelength-Division):** Analog optical equivalent of FDM over fiber using different light wavelengths.
  - **TDM (Time-Division):** Digital; allocates fixed time slots (**Synchronous TDM**) or on-demand slots with addresses (**Statistical/Asynchronous TDM**).
- **Spread Spectrum:** Expands signal bandwidth far beyond the message bandwidth to resist jamming and eavesdropping: **FHSS** (hops carrier frequency via PN code) and **DSSS** (multiplies data with high-rate chipping code).

### Hinglish
Digital-to-Analog mein carrier ke 3 cheezein badal sakte hain: Amplitude badla toh **ASK**, Frequency badli toh **FSK**, Phase badla toh **PSK**, aur Amplitude+Phase dono ek saath badle toh **QAM**! Multiplexing mein **FDM** frequencies baant-ta hai (analog ke liye), jabki **TDM** time slots baant-ta hai (digital ke liye—guard bands ki zaroorat nahi aur hardware simple!).

### Exam answer
**1. ASK (Amplitude Shift Keying):** Varies carrier amplitude while frequency and phase stay constant (`1` $\to A\cos(2\pi f_c t)$, `0` $\to 0$).
```text
Bits:   1        0        1
ASK:  /\/\/\  ________  /\/\/\   (ON for 1, OFF for 0)
```
- Bandwidth: $B = (1 + d) S$, where $S$ = baud rate, $0 \le d \le 1$.

**2. FSK, PSK, QAM & PM:**
- **FSK:** Varies frequency ($f_1, f_2$); noise-resistant but wider bandwidth.
- **PSK:** Varies phase ($0^\circ, 180^\circ$); **QAM** varies both amplitude and phase.
- **Phase Modulation (PM):** Analog modulation where carrier phase shifts proportionally to message amplitude: $s(t) = A_c\cos(2\pi f_c t + k_p m(t))$.

**3. Multiplexing (FDM vs TDM):**
- **FDM:** Splits channel bandwidth into non-overlapping frequency bands (analog signals).
- **TDM:** Splits channel time into frames/slots (digital signals); higher efficiency and simpler hardware than FDM.
- **WDM:** Combines multiple light wavelengths in optical fiber.
- **Spread Spectrum (FHSS / DSSS):** Spreads signal energy over a wide spectrum using a pseudorandom code for anti-jamming and privacy.

# Unit 4 | Transmission Media & Switching

## t-media | Guided & Unguided Transmission Media | sims:
Transmission media sit below the Physical Layer and carry electromagnetic signals between sender and receiver.

### Guided (Wired) Media
1. **Twisted-Pair Cable:** Two insulated copper wires twisted together to cancel electromagnetic interference (EMI) and crosstalk. **UTP** (unshielded, common LAN) vs **STP** (foil-shielded, industrial).
   - **UTP Categories:**

| Cable | Structure / Shielding | Max Bandwidth | Typical Application |
|---|---|---|---|
| **Cat 5** | 4 UTP pairs, looser twist | 100 MHz | 100BASE-TX Fast Ethernet (100 Mbps) |
| **Cat 6** | Tighter twists + internal spline | 250 MHz | Gigabit / 10G Ethernet (short runs) |
| **Cat 7** | Individually shielded pairs + overall shield (S/FTP) | 600 MHz | High-speed 10 Gbps data centers |

2. **Coaxial Cable:** Central copper conductor surrounded by insulator, braided metallic shield, and outer jacket. Higher bandwidth & shielding than UTP. **RG ratings** identify cable spec: **RG-59** (75 $\Omega$, cable TV), **RG-58** (50 $\Omega$, Thin Ethernet), **RG-11** (50 $\Omega$, Thick Ethernet).
3. **Optical Fiber:** Glass/plastic core + lower-index cladding guiding light pulses via **total internal reflection**. **Single-mode** (narrow core, laser, long haul) vs **Multimode** (step-index / graded-index, LED, campus). Immune to EMI, very high bandwidth, low attenuation.

### Unguided (Wireless) Media
Electromagnetic waves broadcast through air/vacuum (**3 kHz to 300 GHz** for radio/microwave, **300 GHz to 400 THz** for infrared):
- **Radio Waves (3 kHz – 1 GHz):** Omnidirectional, penetrates walls, used in AM/FM radio, cordless phones, paging (ground & sky propagation).
- **Microwaves (1 GHz – 300 GHz):** Unidirectional line-of-sight via parabolic dish/horn antennas; used in cellular backhaul, satellite links, Wi-Fi.
- **Infrared (300 GHz – 400 THz):** Short-range line-of-sight; cannot penetrate walls (TV remotes, IrDA).

### Hinglish
Media do tarah ke hain: **Guided** (taar ke andar—Twisted Pair, Coaxial, Fiber) aur **Unguided** (hawa mein—Radio, Microwave, Infrared). Coaxial mein **RG number** yaad rakhna exam MCQ ke liye! Aur Twisted pair mein Cat 5 (100 MHz) $\to$ Cat 6 (250 MHz, beech mein plastic separator/spline) $\to$ Cat 7 (600 MHz, poori shielding) hota hai!

### Exam answer
**1. Guided vs Unguided Media:**
| Aspect | Guided Media | Unguided Media |
|---|---|---|
| Path | Physical cable (copper/glass) | Free space / air |
| Examples | Twisted-pair, Coaxial, Optical fiber | Radio, Microwave, Infrared |
| Security & Interference | Higher security, less EMI (especially fiber) | Prone to eavesdropping & interference |

**2. Coaxial Cable:** Central copper core + dielectric + outer braided shield + jacket. Identified by **RG numbers** (RG-59 TV, RG-58/RG-11 Ethernet); used in broadband CATV and high-frequency links.

**3. Cat 5 vs Cat 6 vs Cat 7:**
- **Cat 5:** UTP, 100 MHz, up to 100 Mbps–1 Gbps.
- **Cat 6:** UTP with internal spline separator, 250 MHz, 1–10 Gbps.
- **Cat 7:** Shielded pairs + outer shield (S/FTP), 600 MHz, 10 Gbps backbone.

**4. Unguided Media:** Radio waves (omnidirectional, 3 kHz–1 GHz), Microwaves (directional line-of-sight, 1–300 GHz), Infrared (short-range indoor, 300 GHz–400 THz).

## t-switching | Switching Techniques (Circuit, Packet & Message Switching) | sims:
**Switching** connects non-adjacent devices across a large network through intermediate nodes (**switches/routers**) rather than requiring direct point-to-point wires between every pair.

### 1. Circuit Switching
Establishes a **dedicated physical path** before any data flows, operating at the Physical Layer in three phases: **(1) Setup**, **(2) Data Transfer**, **(3) Teardown**.
- Constant delay and dedicated bandwidth (no packet headers needed), but wastes idle bandwidth during silence (e.g., traditional PSTN telephone network).

### 2. Message Switching (Store-and-Forward)
Treats the entire message as one unit stored at each intermediate switch, inspected, and forwarded when an outgoing link is free. High delay and large buffer requirements; historically used in telegraph networks.

### 3. Packet Switching (Datagram & Virtual-Circuit)
Splits data into bounded **packets** transmitted independently with **statistical multiplexing** (link shared on demand):
- **Datagram Packet Switching (Connectionless, Network Layer):** Each packet carries full destination address and is routed **independently** via routing tables. Packets of the same message may take **different paths**, experience varying delays, or arrive **out of order** (reassembled at destination).
- **Virtual-Circuit (VC) Packet Switching:** Establishes a logical path first (Setup $\to$ Data $\to$ Teardown) using short **Virtual Circuit Identifiers (VCIs)**; all packets follow the same route in order.

### Hinglish
**Circuit switching** matlab road par VIP convoy ke liye poora rasta block kar dena—jab tak call chal rahi hai, bandwidth kisi aur ko nahi milegi! **Packet switching** mein data chhote packets mein toot-ta hai aur sabhi road share karte hain. **Datagram** mein har packet apna rasta khud dhoondhta hai (alag-alag order mein pahunch sakta hai), jabki **Virtual Circuit** mein ek fixed logical route pehle set ho jaata hai!

### Exam answer
**Three Switching Techniques:**
1. **Circuit Switching:** Reserves a dedicated end-to-end physical path through **setup, transfer, and teardown** phases (fixed delay, idle capacity wasted).
2. **Message Switching:** Stores and forwards complete messages at each intermediate node (high latency, big buffers).
3. **Packet Switching:** Divides messages into packets routed across shared links.

**Datagram Packet Switching in Detail:**
```text
Sender -> [P1, P2, P3] --> R1 --> R2 --> R4 --> Receiver
                            \---> R3 ---/  (out-of-order)
```
- Connectionless (no setup/teardown phase).
- Each packet header contains the **full destination address**; switches consult a **routing table** per packet.
- Packets can follow **different routes**, arrive **out of order**, and experience variable delay, offering high resilience if a link fails.

# Unit 5 | Error Control, Data Link Protocols & Multiple Access

## t-error-detection | Error Detection & Correction (Parity, CRC, Checksum & Hamming) | sims: crc?data=100100&gen=1101 ; hamming?data=1011
Transmission noise flips bits causing **single-bit errors** (1 bit inverted) or **burst errors** ($\ge 2$ bits corrupted). Error control adds **redundant bits** so the receiver detects or corrects errors.

### 1. Parity Check (VRC & LRC) & Checksum
- **Simple Parity (VRC):** Appends **1 redundant bit** per data unit so total `1`s are **even** (even parity) or **odd** (odd parity). Detects any **odd** number of bit errors, misses even-number flips.
  - Example (even parity): `1001011` has four `1`s $\to$ parity bit **`0`**; `0001100` has two `1`s $\to$ **`0`**; `1000000` has one `1` $\to$ **`1`**; `1110111` has six `1`s $\to$ **`0`**.
- **2D Parity (LRC + VRC):** Organizes data in rows/columns and adds row + column parity bits.
- **Checksum:** Splits data into $k$-bit segments, sums them with 1's-complement arithmetic, and complements the sum.

### 2. Cyclic Redundancy Check (CRC)
Uses modulo-2 polynomial division (XOR without borrow/carry):
- Given $k$-bit dataword and $(r+1)$-bit divisor/generator $G(x)$ of degree $r$ (e.g., $x^4+x+1 \implies 10011$, $r = 4$):
  1. Append **$r$ zeros** to the dataword (so a **4-bit** divisor adds **$r = 3$** redundant bits; a 5-bit divisor adds 4 bits).
  2. Divide by $G$ using XOR to obtain the $r$-bit **remainder (CRC)**.
  3. Transmit `Dataword + Remainder`.
- **Receiver Check:** Divide received codeword by $G$. Remainder $= 0 \implies$ **Accept (no error detected)**; Remainder $\ne 0 \implies$ **Discard (error detected)**.

### 3. Hamming Code (Single-Bit Error Correction)
Places parity bits $P_1, P_2, P_4, P_8, \dots$ at **power-of-2 positions** ($1, 2, 4, 8, \dots$ counted 1-based from right or left—always state convention clearly!).
- Standard **Hamming (7,4)** (positions `7 6 5 4 3 2 1` = `d3 d2 d1 P4 d0 P2 P1`, or left-to-right `1..7` = `P1 P2 d3 P4 d2 d1 d0`—check paper convention!):
  - $P_1$ covers positions with bit-0 set: `1, 3, 5, 7`
  - $P_2$ covers positions with bit-1 set: `2, 3, 6, 7`
  - $P_4$ covers positions with bit-2 set: `4, 5, 6, 7`
- **Receiver Syndrome:** Recompute $(C_4 C_2 C_1)_2$ using even parity over the same groups. If $C_4 C_2 C_1 = 000$, no error; otherwise its decimal value directly gives the **exact error bit position** to flip!

### Hinglish
Error detection ke 3 super-stars: **Parity** (sirf 1 extra bit, even/odd `1`s gin-lo), **CRC** (XOR division—jitne bits ka divisor hai usse **ek kam** redundancy bit lagti hai!), aur **Hamming code** (sirf detect nahi, **correct** bhi karta hai!). Hamming mein parity bits hamesha **$2^k$ positions (1, 2, 4, 8)** pe baith-te hain, aur receiver par $C_4 C_2 C_1$ ka binary number seedha bata deta hai ki kaun sa bit kharab hua!

### Exam answer
**1. Parity (VRC):** Adds 1 redundant bit so total `1`s are even (even parity) or odd (odd parity).

**2. Cyclic Redundancy Check (CRC):**
1. If divisor has $n$ bits, append $r = n - 1$ zeros to dataword.
2. Perform modulo-2 (XOR) division by divisor to get $r$-bit remainder.
3. Transmitted codeword = Dataword $\Vert$ Remainder.
4. At receiver, divide codeword by same divisor: remainder $= 0 \implies$ error-free; $\ne 0 \implies$ error.

**3. Hamming (7,4) Code (Even Parity, 1-based positions `1..7`):**
- Parity positions: **1 ($P_1$), 2 ($P_2$), 4 ($P_4$)**; Data positions: **3, 5, 6, 7**.
- Parity equations (even parity):
  - $P_1$ checks $\{1, 3, 5, 7\}$
  - $P_2$ checks $\{2, 3, 6, 7\}$
  - $P_4$ checks $\{4, 5, 6, 7\}$
- Receiver syndrome $S = (C_4 C_2 C_1)_2$: if $S \ne 0$, flip bit at position $S$.

## t-flow-dlc | Flow & Error Control (ARQ) and DLC Protocols (HDLC & PPP) | sims:
The Data Link Layer uses **flow control** (preventing a fast sender from overwhelming a slow receiver) and **error control** (retransmitting lost/corrupted frames via ARQ — Automatic Repeat Request).

### ARQ Protocols (Sliding Window)
1. **Stop-and-Wait ARQ:** Sender transmits **1 frame**, waits for `ACK` before sending next. Simple, low utilization on high-delay links ($W_s = W_r = 1$).
2. **Go-Back-N ARQ:** Sender pipelines up to $W_s = 2^m - 1$ frames without waiting; receiver window $W_r = 1$ (discards out-of-order frames). If frame $k$ is lost/corrupted, sender **retransmits frame $k$ and all subsequent frames** in the window.
3. **Selective-Repeat (Selective-Reject) ARQ:** Both sender and receiver maintain windows of size $W_s = W_r = 2^{m-1}$.
   - Receiver accepts and **buffers out-of-order valid frames** and sends a **NAK** (Negative Acknowledgement) for the specific missing/corrupted frame.
   - Sender retransmits **only the damaged/lost frame**, maximizing bandwidth efficiency on noisy links at the cost of extra receiver sorting/buffering logic.

### Data Link Control Protocols: HDLC & PPP
- **HDLC (High-Level Data Link Control):** Bit-oriented protocol supporting Normal Response Mode (NRM) and Asynchronous Balanced Mode (ABM). Three frame types: **I-frames** (user data), **S-frames** (flow/error control: RR, RNR, REJ, SREJ), **U-frames** (link management). Uses flag `01111110` and **bit stuffing** (inserts `0` after five consecutive `1`s).
- **PPP (Point-to-Point Protocol):** Byte-oriented protocol used over serial/DSL links. Uses **LCP** (link setup/auth PAP & CHAP), **NCP** (network layer config like IP), and **byte stuffing** (`0x7D` escape before `0x7E` flag).

### Hinglish
ARQ ke 3 levels aise samjho: **Stop-and-Wait** matlab ek letter bhej ke reply ka wait karna; **Go-Back-N** matlab ek packet kho gaya toh uske baad ke saare sahi packets bhi dobara bhejo; **Selective-Repeat (Reject)** sabse smart hai—receiver sahi wale packets bacha ke rakhta hai aur sirf kharab wale ke liye **NAK** bhej ke wahi ek mangwata hai! Window size trap: Go-Back-N mein $2^m-1$, Selective Repeat mein $2^{m-1}$!

### Exam answer
**Error Control Protocol:** Mechanism at the Data Link Layer using sequence numbers, timers, ACKs/NAKs, and retransmissions (ARQ) to guarantee error-free, in-order delivery.

**Selective-Reject (Selective-Repeat) ARQ in Detail:**
```text
Sender (Ws=2^(m-1))         Receiver (Wr=2^(m-1))
  Frame 0 -----------------> OK (ACK 1)
  Frame 1 ---- X (lost)
  Frame 2 -----------------> Buffered, sends NAK 1
  Resends ONLY Frame 1 ----> Reorders 1,2 -> delivers
```
1. Sender and receiver window sizes equal $2^{m-1}$ (where $m$ = sequence number bits).
2. Receiver **buffers valid out-of-order frames** instead of discarding them.
3. On detecting a missing/corrupt frame, receiver sends a **NAK** for that specific frame.
4. Sender retransmits **only** the requested frame (or timed-out frame), saving bandwidth over Go-Back-N.

**HDLC & PPP:** HDLC uses bit stuffing (`01111110` flag) and I/S/U frames; PPP uses byte stuffing, LCP, and NCP for point-to-point links.

## t-multiple-access | Multiple Access Protocols (ALOHA, CSMA/CD & CSMA/CA) | sims:
When multiple stations share a single broadcast channel (multipoint link), **Multiple Access Protocols** coordinate transmissions to avoid or recover from collisions.

### 1. Random Access: ALOHA
- **Pure ALOHA:** Transmit whenever data is ready; vulnerable time $= 2 T_{\text{fr}}$. Throughput $S = G e^{-2G}$, maximum efficiency **$18.4\%$** (at $G = 0.5$).
- **Slotted ALOHA:** Time is divided into discrete slots; stations start only at slot boundaries. Vulnerable time $= T_{\text{fr}}$, throughput $S = G e^{-G}$, maximum efficiency **$36.8\%$** (at $G = 1$).

### 2. CSMA, CSMA/CD & CSMA/CA
- **CSMA (Carrier Sense Multiple Access):** "Listen before talk"—sense medium before sending (**1-persistent**, **non-persistent**, **p-persistent**). Collisions can still occur due to propagation delay.
- **CSMA/CD (Collision Detection — Wired Ethernet IEEE 802.3):**
  1. Listen while transmitting; if voltage spikes (collision), **abort immediately** and send a **jamming signal**.
  2. Wait a random **Binary Exponential Backoff** time before retrying.
  3. **Minimum frame condition:** $T_{\text{fr}} \ge 2 T_p$ (transmission time $\ge$ round-trip propagation delay) so the sender detects collision before finishing the frame.
- **CSMA/CA (Collision Avoidance — Wireless IEEE 802.11 Wi-Fi):** Wireless nodes cannot easily detect collisions while transmitting (hidden node problem), so they **avoid** collisions using **Interframe Space (IFS)** delays, random **Contention Window** backoff, and optional **RTS/CTS** handshakes plus link-layer **ACKs**.

### Hinglish
Shared cable par sab ek saath bolenge toh takkar (collision) hogi! **Pure ALOHA** mein jab man kiya tab bolo (18.4% efficiency), **Slotted ALOHA** mein slot ki ghanti pe bolo (36.8%). Wired Ethernet mein **CSMA/CD** bolte-bolte sunta hai aur takkar hote hi ruk jaata hai (`T_fr >= 2*T_p`), par Wi-Fi (**CSMA/CA**) mein takkar sun nahi sakte isliye pehle `IFS` aur `RTS/CTS` se rasta saaf karke bolte hain!

### Exam answer
**1. ALOHA:**
- **Pure ALOHA:** Transmit anytime; vulnerable period $= 2 T_{\text{fr}}$; max throughput $= 18.4\%$.
- **Slotted ALOHA:** Transmit only at slot start; vulnerable period $= T_{\text{fr}}$; max throughput $= 36.8\%$.

**2. CSMA/CD (Wired LANs — IEEE 802.3):**
1. Sense channel idle (CS).
2. Transmit while monitoring for energy/voltage collisions (CD).
3. On collision: abort, broadcast jam signal, wait **binary exponential backoff**, and retry.
4. Requires minimum frame transmission time $T_{\text{fr}} \ge 2 T_p$.

**3. CSMA/CA (Wireless LANs — IEEE 802.11):**
- Uses **IFS** wait, random **contention window**, optional **RTS/CTS** virtual carrier sensing (solves hidden-terminal problem), and mandatory link-layer **ACK** because wireless NICs cannot hear collisions while transmitting.
