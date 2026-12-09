> Note: These notes follow the teacher's Modules I–V for Data Communication exactly: one unit per module, nothing outside them. Past-paper questions on topics not in the modules (OSI layers, TCP/UDP, ASK/PM modulation, Selective-Reject ARQ, LAN types) have been removed.

# Unit 1 | Signals, Bandwidth & Channel Capacity (Module I)

## t-signals | Analog & Digital Signals, Time/Frequency Domain, Composite Signals | sims:
A **signal** is the electrical or electromagnetic form in which data travels over a medium.

### Analog signals
- **Continuous** in time and amplitude: the value can be anything within a range (a smooth sine wave, the human voice, a thermometer reading).
- **Characteristics:** amplitude (peak strength), frequency (cycles per second, Hz), phase (position of the wave relative to time 0) and period ($T = 1/f$).
- **Advantages:** natural representation of real-world quantities; needs less bandwidth for simple information; simple, cheap circuits; very fine resolution.
- **Disadvantages:** noise adds directly to the signal and cannot be removed; quality falls with every copy and with distance; hard to store, encrypt or process by computer.

### Digital signals
- **Discrete**: only a limited set of levels (usually two: 0 and 1), changing in steps.
- **Characteristics:** bit rate (bits per second), bit interval (time for one bit = 1/bit rate), number of levels, and a square-wave shape.
- **Applications:** computers, mobile phones, digital TV/radio, the Internet, CDs/DVDs, digital cameras.
- **Advantages:** strong noise immunity (a receiver only has to decide 0 or 1); signals can be regenerated perfectly by repeaters; easy to store, compress, encrypt and error-check; integrates with computers.
- **Disadvantages:** needs more bandwidth; needs sampling/conversion (ADC/DAC) for real-world data; sampling and quantization add a small error; needs synchronisation.

| Point | Analog | Digital |
|---|---|---|
| Values | Continuous, infinite | Discrete, finite (0/1) |
| Wave shape | Sine wave | Square wave |
| Noise | Affects quality directly | High immunity |
| Bandwidth | Less | More |
| Example | Voice, AM/FM radio | Computer data, CD |

### Time domain vs frequency domain
- **Time-domain plot:** amplitude against **time**. It shows how the signal changes moment to moment (an oscilloscope view).
- **Frequency-domain plot:** amplitude (or power) against **frequency**. It shows which frequencies are present and how strong each is (a spectrum-analyser view). A pure sine wave appears as **one spike**.
- **Envelope power** is the average power over one carrier cycle at a given instant; **peak envelope power (PEP)** is the highest envelope power reached (used to rate transmitters).
- **Phase noise** is rapid random fluctuation of a signal's phase. In the frequency domain it shows as "skirts" that spread around the carrier spike.

### Composite signals
A **composite signal** is made of many sine waves of different frequencies, amplitudes and phases added together. Fourier analysis says any real signal can be broken into such sine components.
- **Periodic composite** signal → its spectrum is a set of **discrete** frequencies (harmonics).
- **Non-periodic composite** signal → its spectrum is a **continuous** range of frequencies.
- **Frequency spectrum** = the collection of all component frequencies. **Bandwidth** = highest frequency − lowest frequency in that spectrum.
- **Functions/uses:** carrying voice, music and video (all composite); allowing many signals to share one medium.
- **Advantages:** represents real, complex information; can be analysed and filtered component by component.
- **Disadvantages:** needs more bandwidth; components can be distorted unequally by the medium (distortion).

### Hinglish
Analog = smooth wave, value kuch bhi ho sakti hai (voice). Digital = sirf 0/1 steps (computer). Time domain mein graph "time vs amplitude" hota hai, frequency domain mein "frequency vs amplitude": ek sine wave = ek spike. Composite signal matlab bahut saari sine waves ka mix; periodic ho to spectrum discrete, non-periodic ho to continuous.

### Exam answer
**Analog vs digital signal:** An analog signal is continuous and can take any value in a range (e.g. voice); a digital signal takes only discrete values, usually 0 and 1 (e.g. computer data). Analog is more affected by noise and needs less bandwidth; digital is noise-resistant, can be regenerated, but needs more bandwidth.

**Time vs frequency domain:** The time-domain plot shows amplitude vs time (instantaneous changes); the frequency-domain plot shows peak amplitude vs frequency (which frequencies are present). A single sine wave of 5 Hz is a continuous wave in time domain but a single spike at 5 Hz in frequency domain. Frequency domain is more compact and shows bandwidth directly.

**Composite signal:** a sum of many sine waves. Periodic → discrete spectrum; non-periodic → continuous spectrum. Bandwidth = $f_{high} - f_{low}$.

## t-bandwidth-bitrate | Bandwidth, Bit Rate & Bit Length | sims: numsys?n=13&from=10
### Bandwidth
**Bandwidth** is the range of frequencies a channel can carry, or the **maximum amount of data** that can be sent per second.
- **Analog bandwidth** is measured in **hertz (Hz)**: $B = f_{high} - f_{low}$. E.g. a signal from 52 kHz to 57 kHz has $B = 5$ kHz.
- **Digital bandwidth** is measured in **bits per second (bps)**.
- **Symmetrical** bandwidth: same upload and download speed (leased lines, business fibre). **Asymmetrical**: download faster than upload (home broadband, ADSL).
- **Bandwidth vs speed:** bandwidth is capacity (width of the pipe); speed is how fast data actually moves.
- **Bandwidth vs latency:** latency is the **delay** (time for data to travel), measured in ms. High bandwidth does not mean low latency.
- **Bandwidth vs throughput:** throughput is the data **actually delivered** per second; it is always ≤ bandwidth because of congestion, errors and overhead.
- **Optimising bandwidth:** QoS (give priority to important traffic such as voice/video), moving services to the cloud, blocking non-essential traffic (e.g. streaming, updates during work hours), and scheduling heavy jobs (backups) for off-peak hours.
- **Importance/functions:** decides how many users and applications a link supports and how fast pages, files and video load.
- **High bandwidth — advantages:** faster downloads, smooth HD streaming and video calls, many users at once. **Disadvantages:** more cost, needs better equipment, can be wasted if not managed.

### Bit rate
**Bit rate** is the number of bits sent per second: $\text{Bit rate} = \dfrac{\text{Number of bits } (D)}{\text{Time } (T)}$, unit bps.
- Media: MP3 audio is typically 128–320 kbps; higher bit rate = better quality but larger files.
- **CBR (constant bit rate):** same rate throughout; predictable size, good for streaming/broadcast. **VBR (variable bit rate):** more bits for complex parts, fewer for simple parts; better quality per size. **Rate-control algorithms** in encoders adjust the bit rate to hit a target size/quality.
- **Bit-rate multiplexing:** combining several streams of different bit rates on one link.
- Applications: streaming, video calls, digital broadcasting, storage planning.

### Bit length
**Bit length** = number of bits needed to represent a number: $\lfloor \log_2 N \rfloor + 1$.
- Example: $13 = 1101_2$ → $\lfloor \log_2 13 \rfloor + 1 = 3 + 1 = 4$ bits.
- $n$ bits give $2^n$ different values. Unsigned range: $0$ to $2^n - 1$. Signed (two's complement) range: $-2^{n-1}$ to $2^{n-1} - 1$ (8-bit: −128 to 127).
- 8 bits = 1 byte. Bit length decides memory needed, range of values, and data size on a link.

### Hinglish
Bandwidth = pipe kitna chauda hai (Hz ya bps). Throughput = actually kitna paani aaya. Latency = paani pahunchne mein kitna time laga. Bit rate = bits/second (D/T). Bit length = floor(log2 N) + 1: 13 ke liye 4 bits.

### Exam answer
**Bit rate** is the number of bits transmitted per second, $BR = D/T$ bps. E.g. 1,000,000 bits in 2 s → 500 kbps.

**Bandwidth** is the range of frequencies ($f_{high} - f_{low}$, in Hz) a signal occupies or a channel passes; in digital terms it is the maximum bps of a link. Types: analog (Hz) / digital (bps); symmetrical / asymmetrical. Throughput (actual delivered rate) ≤ bandwidth; latency is delay and is independent of bandwidth.

**Example:** bandwidth 5 kHz, lowest frequency 52 kHz → highest = 52 + 5 = **57 kHz**.

## t-baseband | Baseband vs Broadband Transmission | sims: linecode?code=unipolar&bits=01001110 ; linecode?code=nrzi&bits=01001110 ; linecode?code=manchester2&bits=01001110 ; linecode?code=ami&bits=01001110
### Baseband transmission
The digital signal is sent **directly** on the medium without shifting it to a carrier; the **whole bandwidth** of the cable carries **one** signal at a time.
- Examples: Ethernet LAN, a PC-to-printer cable.
- **Advantages:** simple and cheap; no modulation needed; bidirectional on the same wire.
- **Disadvantages:** short distance only (signal weakens); only one channel at a time; needs repeaters.

### Encoding used in baseband
| Scheme | Rule | Bandwidth | Sync (clock) | Error detection |
|---|---|---|---|---|
| **NRZ (unipolar)** | 1 = high, 0 = zero for the whole bit | Low | Poor (long runs) | None |
| **NRZ-I** | 1 = change level at start of bit, 0 = no change; baud ≈ N/2 | Low | Better | None |
| **Manchester** | Transition in the **middle** of every bit: 1 = high→low, 0 = low→high (some books use the opposite) | **High (2×)** | Excellent (self-clocking) | None |
| **AMI** | 3 levels: 0 = zero, 1s alternate +V / −V | Low | Good | Limited (detects violations) |

Manchester needs **twice the bandwidth** of NRZ because there can be two level changes per bit. Differential Manchester (always a mid-bit transition, plus a transition at the start for 0) is the other baseband code used in LANs.

### Broadband transmission
The signal is **modulated onto carriers**, and the cable bandwidth is divided into **many channels** (FDM), each carrying a different signal at once.
- Examples: cable TV, cable/DSL Internet, telephone-network data.
- **Advantages:** many channels simultaneously; long distances (amplifiers); supports voice, video and data together.
- **Disadvantages:** costly modulators/amplifiers; complex to install; usually one-directional per channel.

| Point | Baseband | Broadband |
|---|---|---|
| Signal | Digital | Analog (modulated) |
| Direction | Bidirectional | Unidirectional |
| Distance | Short | Long |
| Topology | Bus | Bus and tree |
| Signal boosting | Repeaters | Amplifiers |
| Multiplexing | TDM | FDM |
| Encoding | Manchester / differential Manchester | PSK (modulation) |
| Cable impedance | 50 Ω | 75 Ω |
| Frequency | Below ~100 kHz | Above ~100 kHz |
| Cost | Cheap | Expensive |
| Used in | Ethernet LAN | Cable TV, telephone networks |

### Hinglish
Baseband = ek cable, ek signal, poori bandwidth uski (Ethernet). Broadband = cable ko FDM se tukdon mein baanto, har tukde mein alag channel (cable TV). Manchester mein har bit ke beech mein transition, isliye clock free milti hai par bandwidth double lagti hai.

### Exam answer
**Baseband** sends the digital signal directly, using the full bandwidth for one channel; it uses TDM, repeaters, Manchester coding, 50 Ω cable and suits short-distance bidirectional LANs (Ethernet). **Broadband** modulates signals onto carriers and uses FDM to carry many channels at once over long distances with amplifiers and 75 Ω cable (cable TV).

**Manchester bandwidth:** each bit has a mid-bit transition, so the signal can change twice per bit; minimum bandwidth is about $N$ Hz compared with $N/2$ for NRZ, i.e. **double**. For 2 Mbps: NRZ ≈ 1 MHz, Manchester ≈ 2 MHz (1 MHz extra).

## t-impairments | Attenuation, Distortion & Noise | sims:
Signals reaching the receiver are never exactly what was sent. The three **impairments** are attenuation, distortion and noise.

### Attenuation
**Loss of signal strength (energy)** as it travels, because the medium resists it. Measured in **decibels**: $\text{dB} = 10 \log_{10}(P_2 / P_1)$ (negative = loss).
- **Causes in networks:** distance; higher frequency (high frequencies weaken faster); type of medium; interference/noise.
- **In optical fibre:**
  - **Intrinsic** (inside the glass): **absorption** by impurities (≈ 0.4 dB/km at 1310 nm, ≈ 0.25 dB/km at 1550 nm) and **Rayleigh scattering** by tiny density variations.
  - **Extrinsic** (from outside): **radiative/bending loss** — macro-bending (visible bends) and micro-bending (tiny kinks); **coupling loss** at splices (≈ 0.05–0.3 dB) and connectors (≈ 0.3–0.75 dB).
- **Remedies:** **amplifiers** (analog: boost signal and noise together) and **repeaters/regenerators** (digital: receive → regenerate/amplify → retransmit a clean copy).
- Repeater advantages: extends distance, restores signal, cheap. Disadvantages: adds delay, cannot filter all traffic, one more point of failure. Applications: long cables, fibre links, Wi-Fi range extenders.

### Distortion
**Change in the shape (form) of a signal.** In a composite signal, each frequency component travels at a slightly different speed or is weakened differently, so they arrive out of step.
- **Causes:** different propagation speeds per frequency, non-linear devices, poor/limited bandwidth of the medium, overdriven amplifiers.
- **Types:**
  - **Amplitude distortion** — different frequencies are amplified/attenuated by different amounts.
  - **Frequency distortion** — the medium does not pass all frequencies equally.
  - **Phase (delay) distortion** — components arrive with different delays (phase shift).
  - **Harmonic distortion** — non-linearity creates multiples of the input frequency (100 Hz in → 200, 300, 400 Hz appear).
  - **Intermodulation distortion** — two inputs $f_1, f_2$ create new frequencies $f_1 + f_2$ and $f_2 - f_1$.
- **Effects:** inter-symbol interference, bit errors, poor audio/video quality.
- **Reducing it:** equalisers, linear amplifiers, using media with enough bandwidth, keeping signal levels within range.

### Noise
**Unwanted random energy** added to the signal (heard as hiss, buzz or crackle; flicker in video).
- **Effects:** limits the operating range of a system; reduces receiver sensitivity (weakest signal it can detect); causes bit errors.
- **External noise:** **atmospheric** (lightning, static), **extra-terrestrial** (solar and cosmic noise), **industrial/man-made** (motors, ignition, power lines).
- **Internal noise:** **thermal (Johnson)** noise from random electron motion in resistors; **shot noise** from random arrival of electrons in devices; **transit-time noise** at very high frequencies; miscellaneous such as **flicker** noise at low frequencies.

| Distortion | Noise |
|---|---|
| Change in **shape** of the signal | **Extra unwanted** signal added |
| Caused by the system/medium itself | Comes from external or internal random sources |
| Predictable; can be corrected (equalisers) | Random; can only be reduced (filters, higher SNR) |
| Exists only while a signal is present | Present even with no signal |

### Hinglish
Attenuation = signal kamzor ho gaya (dB mein naapo, repeater/amplifier lagao). Distortion = signal ki shakal badal gayi (har frequency alag speed se pahunchi). Noise = bahar/andar se kachra mix ho gaya (thermal, shot, atmospheric, cosmic). Fibre mein loss: absorption + scattering (intrinsic), bending + splice/connector (extrinsic).

### Exam answer
The three causes of transmission impairment:
1. **Attenuation** — loss of energy with distance; measured in dB ($10\log_{10} P_2/P_1$); overcome with amplifiers/repeaters. In fibre: absorption, scattering, bending and splice/connector losses.
2. **Distortion** — change of signal shape because components of a composite signal travel at different speeds or are attenuated differently. Types: amplitude, frequency, phase, harmonic, intermodulation.
3. **Noise** — unwanted signals added from outside (atmospheric, cosmic, industrial) or inside (thermal, shot, transit-time, flicker); limits range and causes bit errors.

## t-capacity | Nyquist Bit Rate & Shannon Capacity | sims: capacity?B=3000&snr=0&L=2 ; capacity?B=4000&snr=0&L=4 ; capacity?B=3000&snr=1000&L=2 ; capacity?B=4000&snr=15&L=2
Two formulas give the **maximum data rate** of a channel.

### Nyquist bit rate (noiseless channel)
$$\text{Bit rate} = 2B \log_2 L$$
$B$ = bandwidth (Hz), $L$ = number of signal levels.
- Binary signal ($L = 2$): bit rate $= 2B$.
- Example 1: $B = 3$ kHz, $L = 2$ → $2 \times 3000 \times 1 = 6$ kbps.
- Example 2: $B = 4$ kHz, $L = 4$ → $2 \times 4000 \times 2 = 16$ kbps.
- **Effect of $L$:** $L = 2 \to 2B$, $L = 4 \to 4B$, $L = 8 \to 6B$, $L = 16 \to 8B$. More levels → higher rate, but levels get closer together, so the receiver is more easily confused by noise.
- **Bandwidth relation:** bit rate is directly proportional to bandwidth.
- **Nyquist bit rate vs sampling theorem:** the bit-rate formula is about the **channel** (max rate for given $B$ and $L$); the **sampling theorem** is about **digitising** an analog signal: sample at $f_s \ge 2 f_{max}$.

### Shannon capacity (noisy channel)
$$C = B \log_2 (1 + \text{SNR}), \qquad \text{SNR}_{dB} = 10 \log_{10}\frac{S}{N}$$
- Example 1: $B = 3$ kHz, SNR = 30 dB → $S/N = 10^{3} = 1000$ → $C = 3000 \log_2 1001 \approx 3000 \times 9.97 \approx 29.9$ kbps.
- Example 2: $B = 4$ kHz, SNR = 15 → $C = 4000 \log_2 16 = 16$ kbps.
- **Effects:** capacity rises **linearly** with bandwidth but only **logarithmically** with SNR. If SNR = 0, $C = 0$ whatever the bandwidth.
- There is **no $L$** in Shannon's formula: it gives the upper limit for any coding scheme.

| Nyquist | Shannon |
|---|---|
| Noiseless channel | Noisy channel |
| $2B\log_2 L$ | $B\log_2(1 + \text{SNR})$ |
| Depends on number of levels $L$ | Depends on SNR, not on $L$ |
| Theoretical rate for a given scheme | Absolute upper limit of the channel |

In practice: find the upper limit with **Shannon**, choose a slightly lower rate, then use **Nyquist** to find how many levels are needed.

### Hinglish
Nyquist = bina noise ka channel: 2B log2 L. Shannon = noise wala channel: B log2(1+SNR); isme L hai hi nahi. dB diya ho to pehle SNR = 10^(dB/10) nikaalo. Bandwidth double = capacity double; SNR double = sirf thoda sa badhta hai.

### Exam answer
**Nyquist bit rate** (noiseless channel): $\text{Bit rate} = 2B\log_2 L$. For $B = 3000$ Hz and $L = 2$: $2 \times 3000 \times \log_2 2 = $ **6000 bps**.

**Shannon capacity** (noisy channel): $C = B\log_2(1 + \text{SNR})$. For $B = 3000$ Hz and SNR = 30 dB ($= 1000$): $C = 3000 \times \log_2 1001 \approx$ **29.9 kbps**. Shannon gives the maximum possible rate; Nyquist tells how many signal levels are needed to reach a chosen rate.

# Unit 2 | Data Communication, Transmission Modes & Line Coding (Module II)

## t-dc-basics | Components of Data Communication & Communication Channels | sims:
**Data communication** is the exchange of data between two devices through a transmission medium.

### Five components
1. **Message** — the information sent: text, numbers, images, audio, video.
2. **Sender** — the device that sends the message (computer, phone, camera).
3. **Receiver** — the device that receives it.
4. **Transmission medium** — the physical path: cable or air.
5. **Protocol** — the set of **rules** both sides agree on. Without it, two connected devices can exchange signals but cannot understand each other. Examples: **TCP** (breaks data into segments, delivers them reliably and in order) and **IP** (addresses and routes packets to the destination).

```text fig=dc-comm
[Sender] --(message, using protocol)--> [Medium] --> [Receiver]
```

### Types of data flow
- **Simplex** — one direction only (keyboard → computer, TV broadcast).
- **Half-duplex** — both directions, but **one at a time** (walkie-talkie).
- **Full-duplex** — both directions **at the same time** (telephone call).

### Communication channels
**Guided (wired):**
- **Twisted pair** — two insulated copper wires twisted together to cancel interference. **UTP** (unshielded: cheap, LANs, telephones) and **STP** (shielded with foil/braid: less noise, costlier).
- **Coaxial cable** — central copper conductor, insulation, metal shield, outer jacket; higher bandwidth, used for cable TV.
- **Optical fibre** — glass **core** carries light, **cladding** reflects it back in (total internal reflection), protective **sheath/jacket** outside; very high bandwidth, immune to EMI.

**Unguided (wireless):**
- **Microwave** — line-of-sight, high frequency; towers and satellites.
- **Radio waves** — omnidirectional, pass through walls; AM/FM, mobile.
- **Infrared** — short range, cannot pass walls; TV remotes.

### Hinglish
5 components yaad karo: Message, Sender, Receiver, Medium, Protocol. Protocol na ho to dono device "baat" to karenge par samjhenge nahi. Channel do type: guided (wire: twisted pair, coax, fibre) aur unguided (hawa: radio, microwave, infrared).

### Exam answer
**Five components of a data communication system:** (1) **Message** — information to be sent; (2) **Sender** — device that sends it; (3) **Receiver** — device that receives it; (4) **Transmission medium** — physical path such as twisted pair, coaxial cable, optical fibre or air; (5) **Protocol** — set of rules governing the communication (e.g. TCP/IP). Rules that govern a communication exchange are called **protocols**.

## t-modes | Transmission Modes, Parallel & Serial Transmission | sims:
### Simplex, half-duplex and full-duplex
| Point | Simplex | Half-duplex | Full-duplex |
|---|---|---|---|
| Direction | One way only | Both ways, one at a time | Both ways at once |
| Channels | 1 | 1 (shared in turns) | 2 (or split bandwidth) |
| Performance | Lowest | Medium | Best |
| Bandwidth use | Full bandwidth one way | Full bandwidth in the active direction | Shared between both directions (or doubled with 2 links) |
| Example | Keyboard → monitor, TV, radio | Walkie-talkie | Telephone, video call |

- **Simplex** — advantages: simple, cheap, full bandwidth in one direction; disadvantages: no reply/feedback possible.
- **Half-duplex** — advantages: two-way with a single channel, cheaper than full-duplex; disadvantages: must wait for the other side, delay when switching direction.
- **Full-duplex** — advantages: fastest, no waiting, best for real-time conversation; disadvantages: costlier, needs two channels or more complex hardware.

### Parallel transmission
Several bits (e.g. 8) are sent **at the same time** on **multiple wires**, one bit per wire, with each clock tick.
- **Advantages:** fast; simple logic for short distances.
- **Disadvantages:** many wires → costly; **skew** (bits on different wires arrive at slightly different times) and crosstalk, so only short distances.
- **Applications:** inside computers (internal buses), old printer ports, between CPU and memory.

### Serial transmission
Bits are sent **one after another** on a **single wire**. Needs conversion (parallel ↔ serial) at each end, done by a **UART** (asynchronous) or **USART** (synchronous/asynchronous).
- **Advantages:** fewer wires → cheaper; no skew; works over long distances.
- **Types:**
  1. **Asynchronous** — each byte is framed with a **start bit (0)** and **one or more stop bits (1)**; gaps between bytes can vary; no shared clock. "Asynchronous at the byte level, synchronised within each byte." Example: keyboard, mouse, serial terminals.
  2. **Synchronous** — data sent as a continuous stream of **blocks/frames** with no start/stop bits or gaps; sender and receiver share a **clock**; receiver groups the bits. Example: high-speed links, chat over networks, video conferencing.
  3. **Isochronous** — a **constant, guaranteed** data rate with fixed delay; used for real-time audio and video where frames must arrive at regular intervals.

| Point | Synchronous | Asynchronous |
|---|---|---|
| Unit | Blocks/frames | One byte (character) at a time |
| Start/stop bits | No | Yes (start 0, stop 1) |
| Gaps | No gaps | Variable gaps between bytes |
| Clock | Common clock signal | No common clock; each byte resyncs |
| Speed | Fast | Slow |
| Overhead | Low | High (2+ extra bits per byte) |
| Cost | Costly | Cheap, simple |
| Latency | Lower | Higher |
| Example | Video calls, high-speed networks | Keyboard, letters, email terminals |

### Hinglish
Simplex = one-way road (TV), half-duplex = ek-lane bridge (walkie-talkie: "over"), full-duplex = do-lane highway (phone). Parallel = 8 wires mein ek saath 8 bits (fast par skew), serial = ek wire mein ek-ek bit (sasta, long distance). Async = har byte pe start/stop bit; sync = clock share, blocks bhejo; isochronous = fixed rate (live audio/video).

### Exam answer
**Three techniques in serial transmission:**
1. **Asynchronous** — each byte has a start bit (0) and stop bit(s) (1); variable gaps between bytes; no shared clock; simple and cheap but slow (keyboard).
2. **Synchronous** — bits sent as continuous frames without start/stop bits or gaps; sender and receiver share a clock; fast, low overhead (high-speed network links).
3. **Isochronous** — guarantees a fixed data rate and constant delay; used for real-time audio/video.

**Simplex vs half vs full duplex:** simplex is one-way (TV broadcast), half-duplex is two-way one at a time (walkie-talkie), full-duplex is two-way simultaneously (telephone). A television broadcast is **simplex**.

## t-line-coding | Line Coding: Unipolar, Polar & Bipolar | sims: linecode?code=unipolar&bits=01001110 ; linecode?code=urz&bits=01001110 ; linecode?code=polar&bits=01001110 ; linecode?code=rz&bits=01001110 ; linecode?code=ami&bits=01001110 ; linecode?code=brz&bits=01001110
**Line coding** converts a sequence of bits into a digital signal (voltage pulses) for the line. It is **digital-to-digital** conversion, chosen to avoid overlap and inter-symbol interference.

### Properties of a good line code
- Uses **less bandwidth** for the bits carried.
- Uses **power efficiently** for a given bandwidth.
- Low **probability of error**.
- Some **error detection** (bipolar codes can even help correct).
- Favourable **power spectral density** (no DC component).
- Enough **timing content** so the receiver can recover the clock.
- **Transparency** — avoids long strings of 1s or 0s that lose sync.

### Types
**1. Unipolar (On-Off Keying, OOK)** — one polarity: a pulse for 1, nothing for 0.
- **Unipolar NRZ:** 1 = +V for the whole bit (the "mark"), 0 = 0 V.
  - Advantages: simple; less bandwidth.
  - Disadvantages: no error correction; low-frequency (DC) components cause signal droop; no clock; loses sync on long runs of 1s or 0s.
- **Unipolar RZ:** 1 = +V for **half** the bit then back to 0; 0 = 0 V.
  - Advantages: simple; the spectral line at the bit rate can be used as a clock.
  - Disadvantages: no error correction; **twice the bandwidth** of unipolar NRZ; signal droop where the signal is non-zero at 0 Hz.

**2. Polar** — two polarities: +V and −V.
- **Polar NRZ:** 1 = +V, 0 = −V for the whole bit.
  - Advantages: simple; no low-frequency components.
  - Disadvantages: no error correction; no clock; signal droop at non-zero 0 Hz parts.
- **Polar RZ:** 1 = +V for half the bit then 0; 0 = −V for half the bit then 0.
  - Advantages: simple; no low-frequency components.
  - Disadvantages: no error correction; no clock; **twice the bandwidth** of polar NRZ; signal droop.

**3. Bipolar (duo-binary)** — three levels +V, 0, −V. A 0 is 0 V; each 1 **alternates** between +V and −V (**AMI — Alternate Mark Inversion**).
- **Bipolar NRZ:** the pulse for a 1 lasts the whole bit. **Bipolar RZ:** the pulse lasts half the bit.
- Advantages: simple; no low-frequency (DC) components; **less bandwidth** than unipolar and polar NRZ; suits AC-coupled lines (no droop); **single-error detection** (two same-polarity 1s in a row = error).
- Disadvantages: no clock; long strings of 0s lose synchronisation.

| | Unipolar | Polar | Bipolar |
|---|---|---|---|
| Levels | +V, 0 | +V, −V | +V, 0, −V |
| 1 is sent as | +V | +V | Alternating +V/−V |
| 0 is sent as | 0 | −V | 0 |
| DC component | Yes | Less | None |
| Error detection | No | No | Yes (single error) |

**Bandwidth rule:** RZ needs about **twice** the bandwidth of NRZ (a pulse every half-bit). For a 2 Mbps stream: NRZ ≈ 1 MHz, RZ ≈ 2 MHz.

### Hinglish
Line coding = bits ko voltage mein badalna (digital → digital). Unipolar: 1 = +V, 0 = 0 (DC problem). Polar: 1 = +V, 0 = −V. Bipolar (AMI): 0 = 0, aur har 1 ulta-palta +V/−V, isliye DC zero aur ek error pakad leta hai. RZ = aadhe bit ke baad zero pe wapas, isliye bandwidth double.

### Exam answer
**Line coding** is converting binary data into a digital signal for transmission (digital-to-digital encoding). Properties: low bandwidth, power-efficient, low error probability, error-detection ability, no DC component, adequate timing content and transparency.

**Classification:** (1) **Unipolar** — NRZ and RZ (1 = +V, 0 = 0); (2) **Polar** — NRZ and RZ (1 = +V, 0 = −V); (3) **Bipolar** — NRZ and RZ (0 = 0, 1s alternate +V/−V, AMI).

**Unipolar vs polar vs bipolar:** unipolar uses one polarity (+V, 0) and has a DC component; polar uses two (+V, −V) and reduces DC; bipolar uses three (+V, 0, −V), has no DC and detects single errors.

# Unit 3 | Telephone Network, Topology, Multiplexing & PCM (Module III)

## t-telephone | Telephone Network | sims:
The **telephone network** (**POTS**, Plain Old Telephone System) was built to carry voice as analog signals and is a **circuit-switched** network: a dedicated path is set up for each call. It later began carrying data as well.

### Three main components
1. **Local loops** — the **twisted-pair** line from a subscriber's telephone to the nearest end office. Its voice bandwidth is about **4000 Hz** (4 kHz). In a phone number, the first three digits identify the **office**, the next four identify the **local loop**.
2. **Trunks** — high-capacity lines between switching offices. They carry hundreds or thousands of calls through **multiplexing**, over **optical fibre** or **satellite** links.
3. **Switching offices** — contain switches that connect local loops or trunks so a path can be made between two callers. Levels: **end offices** (local), **tandem offices** (connect end offices), **regional offices** (long distance).

```text fig=dc-phone
Phone -- local loop --> End office == trunk ==> Tandem office == trunk ==> Regional office
```

- **Advantages:** reliable dedicated connection; good voice quality; widely available; works in power cuts.
- **Disadvantages:** circuit stays reserved even when silent (wasteful); limited bandwidth (≈ 4 kHz) for data; slow for modern data; costly long-distance calls.
- **Applications:** voice calls, fax, dial-up and DSL Internet, alarm and ATM lines.

### Hinglish
Telephone network = circuit switching: call ke liye ek pakka raasta reserve. Teen cheezein: local loop (ghar se exchange tak twisted pair, 4 kHz), trunk (exchanges ke beech, multiplexed fibre/satellite), switching office (end, tandem, regional).

### Exam answer
The telephone network (POTS) is a circuit-switched network made of: (1) **local loops** — twisted-pair links from subscribers to the end office, with about 4 kHz bandwidth; (2) **trunks** — multiplexed transmission media (fibre, satellite) between offices; (3) **switching offices** — end, tandem and regional offices that connect loops and trunks to create a call path.

## t-topology | Network Topology | sims:
**Topology** is the arrangement of devices (nodes) and links in a network.
- **Physical topology** — how devices are actually wired.
- **Logical topology** — how data actually flows between them.

### Mesh
Every device has a **dedicated point-to-point link** to every other device. Each node needs $N - 1$ links (ports); the whole full mesh needs $N(N-1)/2$ links. **Partial mesh**: only some nodes are fully connected.
- Advantages: robust (one link failure doesn't affect others); no traffic sharing; privacy/security; easy fault identification.
- Disadvantages: huge cabling and ports; expensive; hard to install and reconfigure.

### Star
Each device connects to a **central hub/switch**; devices talk only through the hub.
- Advantages: easy to install and add devices; one cable fault affects only one device; easy fault isolation; less cable than mesh.
- Disadvantages: **hub is a single point of failure**; more cable than bus.

### Bus
One long **backbone cable** with devices connected by drop lines and taps; **terminators** at both ends absorb the signal so it doesn't reflect.
- Advantages: least cable; cheap; easy to install for small networks.
- Disadvantages: backbone break stops the whole network; signal weakens with taps; hard fault isolation; collisions as traffic grows.

### Ring
Each device connects to two neighbours forming a **closed loop**; the signal travels in one direction and **each device acts as a repeater**.
- Advantages: orderly access; easy to install and reconfigure; fault isolation simple (signal stops at break).
- Disadvantages: one break can disable the ring (unless dual ring); adding/removing devices disturbs the loop.

### Tree
A hierarchy: a root/central hub with secondary hubs branching off (a star of stars).
- Advantages: easy expansion; segments can be managed separately; fault in one branch is isolated.
- Disadvantages: root failure breaks the network; lots of cable; complex as it grows.

### Hybrid
A combination of two or more topologies (e.g. star-bus, star-ring).
- Advantages: flexible; reliable; can be tailored to needs.
- Disadvantages: complex design; costly; hard to manage.

```text fig=dc-topology
Mesh: every pair linked     Star: nodes -> [Hub]
Bus:  =|==o==o==o==|=        Ring: o -> o -> o -> back
Tree: [root] -> hubs -> nodes
```

### Hinglish
Mesh = sab sab se jude (N(N-1)/2 links, mehenga par sabse safe). Star = sab hub se (hub gaya to sab gaya). Bus = ek backbone, dono end pe terminator. Ring = gol chain, har device repeater. Tree = star ka hierarchy. Hybrid = mix.

### Exam answer
**Network topology** is the geometric arrangement of links and nodes. Four basic topologies with one advantage each:
1. **Mesh** — dedicated link between every pair ($N(N-1)/2$ links); robust and secure.
2. **Star** — all devices connected to a central hub; easy installation and fault isolation.
3. **Bus** — one backbone cable with terminators; least cabling and cheap.
4. **Ring** — closed loop, each device a repeater; easy to install and reconfigure.
Tree (hierarchy of stars) and hybrid (combination) are also used. Multipoint topologies (one link shared by many devices) are **bus** and, with a shared hub, **star/tree**.

## t-mux | Multiplexing: FDM, TDM & WDM | sims:
**Multiplexing** sends **several signals over one link** at the same time. A **multiplexer (MUX)** combines them; a **demultiplexer (DEMUX)** separates them at the other end.
- **Uses:** telephone trunks, cable TV, radio/TV broadcasting, fibre backbones, satellite links.

```text fig=dc-mux
Signal 1 \                  / Signal 1
Signal 2 -- [MUX] == link == [DEMUX] -- Signal 2
Signal 3 /                  \ Signal 3
```

### FDM — Frequency Division Multiplexing
An **analog** technique: the link bandwidth is split into frequency bands; each signal is **modulated onto its own carrier** frequency. **Guard bands** (unused strips) separate channels so they don't overlap.
- Examples: radio and TV broadcasting, cable TV.
- Problem: **crosstalk** if guard bands are too small; needs many modulators/filters.

### TDM — Time Division Multiplexing
A **digital** technique: the link's time is divided into **slots**; each input takes a turn using the **whole bandwidth**.
- **Synchronous TDM:** every input gets a **fixed slot in every frame** whether or not it has data → **empty slots** waste capacity. A **sync (framing) bit** is added to each frame so the receiver stays aligned.
- **Statistical (asynchronous) TDM:** slots are given **only to inputs that have data**; each slot carries an **address** of its source. More efficient, fewer wasted slots.
- **TDM advantages over FDM:** digital (works with computers), no guard bands or carriers needed, less crosstalk, simpler and cheaper hardware, uses full bandwidth per slot, easy to add error control.

### WDM — Wavelength Division Multiplexing
Like FDM but for **light** in optical fibre: each signal uses a different **wavelength (colour)**; a prism/grating combines and splits them.
- **DWDM (Dense):** up to about **80 channels**, wavelengths very close (≤ 0.8 nm apart); very high capacity, long-haul backbones; costly.
- **CWDM (Coarse):** up to about **18 channels**, wavelengths **20 nm** apart; cheaper, shorter distances.
- **Advantages over TDM:** huge capacity on one fibre; each channel independent (different rates/protocols); easy to add capacity by adding wavelengths.

### Multiplexing — advantages and disadvantages
- Advantages: one link carries many signals → saves cost and cable; efficient use of bandwidth; easier management.
- Disadvantages: complex and costly MUX/DEMUX equipment; crosstalk/interference between channels; if the shared link fails, all signals stop; possible delay (TDM).

| Point | Synchronous TDM | Statistical TDM |
|---|---|---|
| Slot allocation | Fixed for every input | Only to inputs with data |
| Empty slots | Yes (wasted) | Few or none |
| Address in slot | Not needed | Needed |
| Efficiency | Lower | Higher |

### Hinglish
Multiplexing = ek road pe bahut gaadiyan. FDM = road ko lanes (frequency) mein baanto, beech mein guard band (analog, radio/TV). TDM = har gaadi ko time slot do (digital). Synchronous TDM mein slot fixed, khaali ho to bhi; statistical mein sirf jisko data bhejna hai use slot + address. WDM = fibre mein alag colour ki light: DWDM 80 channels paas-paas, CWDM 18 channels door-door (20 nm).

### Exam answer
**Multiplexing** is a set of techniques that allows several signals to share one data link. **FDM** is an analog technique in which the bandwidth of the link is divided into channels; each signal modulates a different carrier frequency, and guard bands separate the channels to prevent crosstalk. At the receiver, band-pass filters separate the channels and demodulators recover each signal. Examples: AM/FM radio, cable TV. **FDM** is the multiplexing technique that transmits analog signals.

**Advantages of TDM over FDM:** digital and computer-friendly, no guard bands or carrier modulators, less crosstalk, simpler hardware, each slot uses the full bandwidth.

## t-pcm | Pulse Code Modulation (PCM) | sims:
**PCM** converts an **analog** signal (e.g. voice) into a **digital** bit stream so it can be sent over digital links.

### Block diagram (transmitter → channel → receiver)
```text fig=dc-pcm
Analog in -> [LPF] -> [Sampler] -> [Quantizer] -> [Encoder] -> ~~ channel with [Regenerative repeaters] ~~ -> [Decoder] -> [Reconstruction filter] -> Analog out
```
1. **Low-pass filter (anti-aliasing)** — removes frequencies above the highest wanted frequency $W$ so sampling won't cause aliasing.
2. **Sampler** — takes samples at regular intervals. **Sampling theorem:** $f_s \ge 2W$ (twice the highest frequency, the **Nyquist rate**).
3. **Quantizer** — rounds each sample to the nearest of $L$ fixed levels (adds small **quantization error/noise**).
4. **Encoder** — converts each level into a binary code of $n = \log_2 L$ bits.
5. **Regenerative repeaters** — along the channel, rebuild clean pulses to remove noise.
6. **Decoder** — turns the received codes back into quantized levels.
7. **Reconstruction filter** — a low-pass filter that smooths the pulses back into the analog signal.

**Bit rate of PCM** $= f_s \times n$. Example: voice up to 4 kHz → $f_s = 8000$ samples/s; 8 bits/sample → **64 kbps**.

### Hinglish
PCM = analog ko digital banana. Pehle LPF (aliasing roko), phir sample karo ($f_s \ge 2W$), phir quantize (nearest level), phir encode (binary). Raaste mein regenerative repeater, receiver pe decoder + reconstruction filter. Bit rate = f_s × bits per sample.

### Exam answer
**Pulse Code Modulation** converts an analog signal to digital. **Transmitter:** low-pass (anti-aliasing) filter → sampler (sample at $f_s \ge 2W$, Nyquist rate) → quantizer (round to $L$ levels) → encoder ($n = \log_2 L$ bits per sample). **Channel:** regenerative repeaters restore the pulses. **Receiver:** decoder → reconstruction (low-pass) filter gives back the analog signal. Bit rate $= f_s \times n$; e.g. 4 kHz voice, 8 bits → $8000 \times 8 = 64$ kbps. The Nyquist theorem sets the minimum sampling rate at **twice the highest frequency** of the signal.

# Unit 4 | Switching, Error Detection & Correction, ISDN (Module IV)

## t-switching | Switching Techniques | sims:
**Switching** transfers data from one device to another within a network or across networks using **switches**. A switch works mainly at the **data-link layer (Layer 2)**, forwarding **frames** by **MAC address**, sending each frame only to the intended device (less interference); traffic for outside the local network goes to a router.

### How a network switch handles a frame
1. **Frame reception** — receives a frame from a device.
2. **MAC address extraction** — reads the destination MAC from the header.
3. **Lookup** — searches its MAC (switching) table.
4. **Forwarding** — if found, sends to that port; if not, **floods** to all ports except the incoming one.
5. **Table update** — learns the **source** MAC and its port for next time.
6. **Frame transmission** — delivers the frame to the destination.

### Types of switching
1. **Message switching** — the **whole message** goes to an intermediate node, is **stored** there, then forwarded (**store-and-forward**); no dedicated path. *Like a letter stored at each post office before moving on.* Needs large storage; delay is high.
2. **Circuit switching** — a **dedicated path** is set up **before** data is sent and stays reserved for the whole session (traditional telephone). Fixed bandwidth, low latency, but the path is wasted when idle. *Like reserving a private road for the whole trip.*
3. **Packet switching** — data is split into small **packets**, each carrying part of the message and the **destination address**; packets may travel by **different paths** and are **reassembled** at the destination. Basis of the Internet; efficient use of links. *Like sending a book chapter by chapter through different couriers.*

| Point | Circuit | Message | Packet |
|---|---|---|---|
| Path | Dedicated, set up first | None; hop by hop | None; each packet routed |
| Unit | Continuous stream | Whole message | Small packets |
| Storage at nodes | No | Yes (whole message) | Briefly (packets) |
| Efficiency | Low (idle reserved) | Medium | High |
| Example | Telephone | Old telegram/email systems | Internet |

### Hinglish
Switch frame ka destination MAC dekhta hai, table mein mile to us port pe, na mile to sab ports pe flood; source MAC seekh leta hai. Teen switching: message (poora message store-and-forward, post office), circuit (pehle raasta reserve, phone call), packet (tukde alag-alag raaste, Internet).

### Exam answer
**Types of switching:**
1. **Circuit switching** — a dedicated path is established before transmission and reserved for the whole session; fixed bandwidth and low delay (telephone network).
2. **Message switching** — the entire message is stored at each intermediate node and then forwarded (store-and-forward); no dedicated path.
3. **Packet switching** — the message is divided into packets, each carrying the destination address; packets may take different routes and are reassembled at the destination. This independent routing of packets is **datagram** packet switching; it uses links efficiently and is the basis of the Internet.

## t-error-detection | Types of Errors & Error Detection (VRC, LRC, CRC) | sims: crc?data=100100&gen=1101 ; crc?data=1101011011&gen=10011
### Types of errors in a computer network
1. **Transmission error** — bits corrupted on the way by EMI, weak signals or faulty hardware. Fix: error detection/correction (CRC, checksum), good cables.
2. **Data packet loss** — packets dropped by congestion, routing errors or faulty devices; causes retransmission, glitches in live audio/video. Fix: FEC, congestion control, updated devices.
3. **Network latency** — delay because of congestion or mismatched processing speed; hurts gaming and video calls. Fix: QoS, more bandwidth, better routing, caching.
4. **Configuration errors** — misconfigured or pirated software → wrong routing, instability, security holes.
5. **Hardware failures** — old or faulty switches/routers, power cuts → outages and data loss. Fix: maintenance, backups, spares.

**Bit-level errors:**
- **Single-bit error** — only **one bit** changes. E.g. 0111 (7) sent, 0011 (3) received. Small but can corrupt the whole meaning.
- **Burst error** — **two or more** bits change in a short time (impulsive noise, interference). E.g. 110001 sent, 101101 received (3 bits wrong). Handled by strong codes such as Reed–Solomon, or by retransmission.

### Error detection
The sender adds **redundant bits**; the receiver checks them. If an error is found, the frame is discarded and may be retransmitted. Common methods: **parity (VRC)**, **LRC**, **checksum** and **CRC**.

### VRC — Vertical Redundancy Check (parity check)
One **parity bit** is added to each data unit so the total number of 1s is **even** (even parity) or **odd** (odd parity).
- Example (even parity): data 1100111 has five 1s → add **1** → send **11001111** (six 1s). Receiver counts 1s; odd count → error.
- **Advantages:** detects **all single-bit errors**; detects burst errors with an **odd** number of changed bits; simple and cheap.
- **Disadvantages:** cannot detect an **even** number of changed bits (11001111 → 01011111 still has even parity); only detects, cannot correct; adds overhead.
- VRC is the method with **just one redundant bit per data unit**.

### LRC — Longitudinal Redundancy Check (2-D parity)
Data is arranged in **rows and columns**; a parity bit is computed for **each column**, and the result is sent as an extra **LRC row**.
- Example: 32 bits → 4 rows × 8 columns → 8 parity bits added (40 bits sent).
```text
11100111
11011101
00111001
10101001
-------- (even parity per column)
10101010  <- LRC
```
- **Advantages:** detects many **burst** and multiple-bit errors; simple.
- **Disadvantages:** misses errors where the **same bit positions** change in two rows (e.g. 110011 010101 → 010010 110100, bits 1 and 6 changed in both units); only detects; extra bits.

### Checksum
The sender adds up the data segments (1's complement arithmetic), complements the sum and sends it with the data; the receiver adds everything and expects all 1s (complement 0).

### CRC — Cyclic Redundancy Check
Uses a **generator polynomial** (the **key/divisor**) known to sender and receiver. E.g. $x^3 + x + 1$ → key 1011; $x^3 + x^2 + 1$ → key 1101.
- **Sender:** append $k - 1$ zeros to the data ($k$ = key length) → divide by the key using **modulo-2 division** (XOR, no borrows) → the $(k-1)$-bit **remainder** is the CRC → append it to the data.
- **Receiver:** divide the received codeword by the same key. **Remainder 0 → no error**; non-zero → error.
- **Modulo-2 division:** like long division, but subtract = XOR; if the leading bit is 0, XOR with zeros; bring down one bit each step.

**Worked example** — data 100100, key 1101 ($x^3 + x^2 + 1$):
```text
Dividend 100100000 (3 zeros appended), divisor 1101
1001 XOR 1101 = 100 -> bring down 0 -> 1000
1000 XOR 1101 = 101 -> bring down 0 -> 1010
1010 XOR 1101 = 111 -> bring down 0 -> 1110
1110 XOR 1101 = 011 -> bring down 0 -> 0110
0110 XOR 0000 = 110 -> bring down 0 -> 1100   (leading 0: XOR with 0000)
1100 XOR 1101 = 001  -> remainder = 001
```
Codeword sent: **100100 001** → 100100001. Receiver divides 100100001 by 1101 → remainder 000 → no error. If 100000001 arrives, the remainder is non-zero → error detected.
- Redundant bits added = key length − 1 (a 4-bit divisor adds 3 bits).

### Hinglish
Errors: single-bit (ek bit ulta) vs burst (kai bits). VRC = ek parity bit (odd number of errors pakadta hai, even nahi). LRC = rows-columns banao, har column ka parity row bhejo. CRC = data ke peeche (key length − 1) zero lagao, XOR se divide karo, remainder ko data ke peeche jodo; receiver pe remainder 0 to sab theek.

### Exam answer
**CRC (data 100100, generator $x^3+x^2+1$ = 1101):** append 3 zeros → 100100000. Divide by 1101 using XOR (modulo-2) → remainder **001**. Transmitted codeword = **100100001**. The receiver divides by 1101; remainder 000 means no error, any non-zero remainder means an error.

**Purpose of CRC:** to detect accidental changes (single-bit and burst errors) in transmitted data using polynomial (modulo-2) division with a generator known to both ends.

**VRC:** one parity bit per data unit (even/odd); detects all single-bit errors and odd-numbered burst errors but not even-numbered ones. **LRC:** column-wise parity over a block arranged in rows, sent as an extra row; detects most burst errors.

## t-error-correction | Error Correction: Hamming, Reed–Solomon & ARQ | sims: hamming?data=1011&flip=0&label=No%20error ; hamming?data=1011&flip=6&label=1-bit%20error%20(bit%206)
**Error correction** finds **and fixes** errors so the receiver gets the correct data.

### Forward Error Correction (FEC)
- The sender adds **redundant bits**; the receiver **detects and corrects** errors **by itself**, with **no retransmission**.
- Lower delay; used where retransmission is costly or impossible: wireless, satellite, multimedia streaming.

**Hamming code** (simple FEC):
- **Corrects single-bit errors** and **detects two-bit errors** (cannot correct two).
- Parity bits sit at positions that are **powers of 2**: 1, 2, 4, 8, 16 …
- Each parity bit checks a specific group of positions: P1 checks positions with bit 1 set (1, 3, 5, 7, …), P2 checks 2, 3, 6, 7, …, P4 checks 4–7, 12–15, ….
- The receiver recomputes the checks; the result (**syndrome**) read as a binary number gives the **position of the wrong bit**, which is flipped.
- Number of parity bits $r$: smallest $r$ with $2^r \ge m + r + 1$ ($m$ data bits). For 4 data bits, $r = 3$ → Hamming(7,4).

**Example (even parity), data 1011:** positions 7 6 5 4 3 2 1 = d4 d3 d2 P4 d1 P2 P1. With d = 1,0,1,1 (positions 7,6,5,3 = 1,0,1,1): P1 (1,3,5,7) = 1⊕1⊕1 = 1; P2 (2,3,6,7) = 1⊕0⊕1 = 0; P4 (4,5,6,7) = 1⊕0⊕1 = 0 → codeword **1010101**. If bit 6 flips, the checks give P4 P2 P1 = 1 1 0 = 6 → flip bit 6.

**Reed–Solomon code:**
- Block FEC that works on **symbols** (groups of bits), not single bits.
- With **2t** extra parity symbols it corrects up to **t** wrong symbols.
- Very good for **burst errors** (a burst damages a few whole symbols).
- Used in CDs, DVDs, Blu-ray, **QR codes**, barcodes, satellites, digital TV. Stronger than Hamming but needs more computation.

### Backward Error Correction (retransmission, ARQ)
- The receiver only **detects** errors; it asks the sender to **resend** (Automatic Repeat reQuest). Needs a **feedback channel**; reliable but adds delay.
- Common ARQ methods: **Stop-and-Wait**, **Go-Back-N** (and Selective Repeat).

**Stop-and-Wait ARQ:**
- Send **one frame**, then **wait for its ACK**.
- Frame lost/damaged or ACK lost → **timer expires** → resend the same frame.
- Simple and reliable, but inefficient on fast or long-delay links (sender sits idle).

**Go-Back-N ARQ:**
- Sender keeps a **sliding window** and sends several frames without waiting.
- Receiver accepts frames **only in order**; out-of-order frames are discarded; it sends **cumulative ACKs**.
- If frame $n$ is lost/corrupted, the sender resends frame $n$ **and all frames after it** in the window.
- Better throughput than Stop-and-Wait, but wastes bandwidth when errors are frequent.

```text fig=dc-arq
Stop-and-Wait:  F0 -> ACK, F1 -> (lost) ... timeout ... F1 -> ACK
Go-Back-N:      F0 F1 F2 F3 (F2 lost)  ->  resend F2 F3
```

### Applications of error correction
- Wireless/mobile (4G/5G, Wi-Fi): convolutional, turbo and LDPC codes.
- Satellite and deep space: Reed–Solomon and convolutional codes (retransmission too slow).
- Storage (HDD, SSD, CD, DVD): Hamming, Reed–Solomon, BCH codes.
- QR codes, barcodes, digital TV and radio: Reed–Solomon / FEC.

| FEC | Backward (ARQ) |
|---|---|
| Receiver corrects by itself | Receiver asks for retransmission |
| No feedback channel needed | Needs feedback channel |
| More redundant bits | Fewer redundant bits |
| Low delay | Extra delay on errors |
| Satellite, streaming, storage | Wired networks, file transfer |

### Hinglish
FEC = receiver khud theek kar le (Hamming: single bit correct, 2 bit detect; Reed–Solomon: burst errors, QR code/CD). Backward = "dobara bhejo" (ARQ). Stop-and-Wait = ek frame, ACK ka wait. Go-Back-N = window bhar ke bhejo, ek kharab to usse aage sab dobara.

### Exam answer
**Error correction** methods: (1) **Forward Error Correction** — redundant bits let the receiver correct errors itself without retransmission (Hamming code corrects single-bit errors; Reed–Solomon corrects symbol/burst errors). (2) **Backward Error Correction (ARQ)** — receiver detects the error and requests retransmission: **Stop-and-Wait** (one frame, wait for ACK, resend on timeout) and **Go-Back-N** (window of frames, cumulative ACKs, resend the lost frame and all after it).

**Hamming code:** parity bits at positions 1, 2, 4, …; each checks the positions whose binary index contains that bit. At the receiver the recomputed parity bits form the syndrome, whose binary value is the position of the erroneous bit.

## t-isdn | ISDN (Integrated Services Digital Network) | sims:
**ISDN** is a set of standards for sending **voice, video and data together in digital form** over the ordinary telephone network (PSTN), end to end.
- Circuit-switched, but also gives access to packet-switched networks.
- Built on **64 kbps** channels; a basic line gives up to **128 kbps**; more speed by **bonding** channels (e.g. 3–4 BRIs = 6–8 B channels).
- Standardised by **ITU-T** (formerly CCITT); signalling protocol Q.931 (1986).

### Channels and interfaces
- **B (bearer) channel** — 64 kbps, carries the user's voice/data.
- **D (data/signalling) channel** — carries call set-up/control signals.

| | BRI (Basic Rate Interface) | PRI (Primary Rate Interface) |
|---|---|---|
| Channels | **2B + D** | **23B + D** (USA) or 30B + D (Europe/India) |
| B channel | 64 kbps each | 64 kbps each |
| D channel | 16 kbps | 64 kbps |
| User rate | 2×64 + 16 = **144 kbps** | 23×64 + 64 = **1.536 Mbps** |
| Overhead | 48 kbps | 8 kbps |
| Total pipe | **192 kbps** | **1.544 Mbps** |
| Users | Homes, small offices | Businesses, PBX |

- **B-ISDN (Broadband ISDN):** rates **above the primary rate**, built on **optical fibre** (narrowband ISDN uses copper).

### ISDN services
1. **Bearer services** — just **carry** information (voice, data, video) without changing it; correspond to OSI layers 1–3; can use circuit-, packet-, frame- or cell-switching.
2. **Teleservices** — the network may **process/change** the content; layers 4–7; e.g. telephony, teletex, telefax, videotex, telex, teleconferencing.
3. **Supplementary services** — extra features on top: reverse charging, call waiting, message handling.

### ITU-T principles
Support switched and non-switched applications; support voice and non-voice; rely on 64 kbps connections; intelligence in the network; layered protocol architecture; variety of configurations.

- **Advantages:** reliable digital connection; several channels on one line; faster than analog dial-up; efficient bandwidth use; better call quality; flexible; integrated voice + data.
- **Disadvantages:** costlier than ordinary lines; needs special digital equipment; less flexible; limited coverage; high installation/maintenance cost; limited features compared to modern broadband.

### Hinglish
ISDN = phone line pe voice + data dono digital. B channel = 64 kbps (data), D channel = signalling. BRI = 2B + D = 144 kbps (+48 overhead = 192). PRI = 23B + D = 1.536 Mbps (+8 = 1.544). Services: bearer (sirf le jao), tele (process bhi karo), supplementary (call waiting jaisi extras).

### Exam answer
**ISDN** is a digital network standard (ITU-T) that carries voice, data and video together over the telephone network using 64 kbps channels. **BRI** = 2B (64 kbps) + 1D (16 kbps) = 144 kbps (192 kbps with overhead), for homes and small offices. **PRI** = 23B + 1D (64 kbps) = 1.536 Mbps (1.544 Mbps with overhead), for businesses. **Services:** bearer (transfer without change), teleservices (telephony, telefax, videotex, teleconferencing) and supplementary (call waiting, reverse charging). Advantages: reliable, multiple digital channels, faster than analog. Disadvantages: costly, special equipment, limited coverage.

# Unit 5 | Transmission Media, RJ45, NIC & Cabling (Module V)

## t-media | Guided & Unguided Transmission Media | sims:
**Transmission media** is the physical or wireless path that carries signals between devices. Choice depends on **distance**, **bandwidth (speed)**, **noise/interference** and **cost/installation**.

### Guided (wired / bounded) media
Signal travels along a **physical cable** on a fixed path; higher rates and better security than most wireless.

**1. Twisted pair cable** — two insulated copper wires **twisted** together to reduce EMI and crosstalk; many pairs in one sheath; cheap and flexible; used in telephones and LANs.
- **UTP (Unshielded):** no metal shield. Advantages: cheapest, easy to install, high speed over short distances, used in Ethernet/telephone. Disadvantages: lower performance than STP, short distance (attenuation), more affected by noise.
- **STP (Shielded):** foil or braided shield around the pairs. Advantages: better performance at high rates, much less EMI/crosstalk, stable in noisy places. Disadvantages: costlier, harder to install/terminate, bulkier.

**2. Coaxial cable** — central copper conductor → dielectric insulation → metal shield (braid) → outer jacket.
- Supports **baseband** (one channel) and **broadband** (many channels via FDM); higher bandwidth than twisted pair; strong noise resistance.
- Used in cable TV (CATV), broadband networks, analog TV. Coax cables are graded by **RG (Radio Government) numbers** (e.g. RG-59 for TV, RG-58 for thin Ethernet).
- Advantages: higher bandwidth, good signal quality, multiple channels (FDM), less EMI. Disadvantages: costlier than twisted pair, needs grounding, bulky, can be tapped.

**3. Optical fibre cable** — carries **light** through a glass/plastic **core**; the **cladding** has a lower refractive index so light stays in by **total internal reflection**.
- Huge bandwidth, long distance, unidirectional or bidirectional, WDM allows many signals on one fibre.
- Advantages: very high bandwidth, light and thin, low attenuation, **immune to EMI**, resists corrosion. Disadvantages: hard to install/splice, high initial cost, fragile.
- Applications: medical (endoscopy, laser surgery), defence/aerospace, Internet backbones and undersea cables, industrial sensing.

### Unguided (wireless / unbounded) media
Electromagnetic waves through air or vacuum; less secure (broadcast), good for long distance and mobility.

**1. Radio waves — 3 kHz to 300 GHz**
- Easy to generate, **pass through walls**, **no line-of-sight** needed, omnidirectional → broadcasting.
- Uses: AM/FM radio, TV, cordless phones, wireless communication. Shortwave (AM), VHF (FM, TV), UHF (TV, mobile).
- Components: transmitter (generates and modulates), receiver (receives and demodulates).

**2. Microwaves — 1 GHz to 300 GHz**
- **Line-of-sight**; antennas must be aligned; range depends on antenna height.
- Uses: mobile phones, satellite links, TV distribution.
- Advantages: cheaper than laying cable, no land needed, crosses difficult terrain/oceans, high data rates. Disadvantages: less secure, affected by rain/fog, blocked by obstacles, costly antennas.

**3. Infrared — 300 GHz to 400 THz**
- Short range; **cannot pass through walls** (less interference between rooms).
- Uses: TV remotes, wireless keyboards/mice, printers.

| Guided | Unguided |
|---|---|
| Physical cable | Free space (air) |
| Signal confined to path | Broadcast in all/one direction |
| More secure | Less secure |
| Twisted pair, coax, fibre | Radio, microwave, infrared |
| Costly to lay over long distances | Easy for long distance and mobility |

### Hinglish
Guided = wire (twisted pair: UTP sasta, STP shielded; coax: cable TV, RG number; fibre: light, total internal reflection, EMI-free). Unguided = hawa: radio 3 kHz–300 GHz (diwaar ke paar), microwave 1–300 GHz (line of sight), infrared 300 GHz–400 THz (remote, diwaar nahi).

### Exam answer
**Guided media** carry signals along a physical cable: **twisted pair** (UTP/STP, telephones and LANs), **coaxial cable** (central conductor, insulation, shield, jacket; cable TV; graded by RG number) and **optical fibre** (light by total internal reflection; very high bandwidth, EMI-immune). **Unguided media** carry electromagnetic waves through air: **radio waves** (3 kHz–300 GHz, omnidirectional, through walls; radio/TV), **microwaves** (1–300 GHz, line-of-sight; satellite, mobile), **infrared** (300 GHz–400 THz, short range; remotes). Guided media are more secure and faster; unguided media are cheaper over long distances and allow mobility.

## t-rj45-nic | RJ45 Connector & Network Interface Card (NIC) | sims:
### RJ45 connector
**RJ = Registered Jack**; types include RJ11 (telephone), RJ45, RJ48, RJ61. **RJ45** is the most common connector for wired **Ethernet** LANs; first designed for telephones; wider than a phone (RJ11) plug; mostly used in **star topology** to connect PCs to switches, routers and servers.

**Structure:**
- Transparent plastic, **8P8C** (8 positions, 8 contacts) → connects **8 wires** (4 solid colour, 4 striped).
- Used with UTP or STP cable; categories like Cat 5e, Cat 6, Cat 7.
- Wire colours: white/green, green, white/orange, blue, white/blue, orange, white/brown, brown.
- Two wiring standards: **T568A** (green pair before orange; backward compatible with old wiring) and **T568B** (orange before green; slightly better noise resistance).

- **Advantages:** high speed; cheap; good bandwidth (100 Mbps and beyond, up to 10 Gbps with the right cable); reliable.
- **Disadvantages:** not compatible with other connectors; not weatherproof, so less durable.

### Network Interface Card (NIC)
A **hardware** component that lets a device **connect to a network**; the interface between the computer and the network. Also called network card, network adapter, LAN card or Ethernet card. May be built in or an expansion card; switches contain NICs too; needs a **driver** to talk to the OS.
- Works at **Layer 1 (Physical)** — sends/receives signals — and **Layer 2 (Data Link)** — framing and MAC addressing.
- Wired NIC converts data ↔ **electrical** signals; wireless NIC converts data ↔ **radio** signals.

**Characteristics:**
1. **MAC address** — unique **48-bit (6-byte)** physical address burned in by the manufacturer; first half = vendor ID, second half = device ID.
2. **Network connection port** — e.g. RJ45 for Ethernet or a fibre port; must match the cable.
3. **Status LEDs** — **link light** (physical connection OK) and **activity light** (blinks while sending/receiving).

**Types:**
1. **Wired (Ethernet) NIC** — uses cables; introduced with Ethernet (Robert Metcalfe); high speed (1 Gbps+), more secure and stable; used in LAN/MAN/WAN, gaming, video conferencing. E.g. PCIe gigabit adapters, built-in Ethernet ports.
2. **Wireless NIC** — connects by radio (Wi-Fi); gives mobility; built into laptops/phones or added via USB/internal card; supports modern standards like **Wi-Fi 6**. E.g. dual-band wireless adapters, USB Wi-Fi adapters.

### Hinglish
RJ45 = Ethernet ka plug: 8P8C, 8 wires, T568A (green pehle) vs T568B (orange pehle). NIC = computer ko network se jodne wala card; Layer 1 + Layer 2 pe kaam; har NIC ka unique 48-bit MAC; LEDs: link aur activity. Types: wired (Ethernet) aur wireless (Wi-Fi 6).

### Exam answer
**RJ45** (Registered Jack 45) is an 8P8C connector used to terminate twisted-pair Ethernet cables; 8 wires in T568A or T568B colour order; used in star-topology LANs. Advantages: fast, cheap, reliable; disadvantages: not compatible with other connectors and not weatherproof.

**NIC** is the hardware that connects a device to a network, working at the physical layer (signals) and data-link layer (framing, MAC). Characteristics: unique 48-bit MAC address, network port, link/activity LEDs. Types: wired Ethernet NIC and wireless (Wi-Fi) NIC.

## t-cables | Ethernet Cable Standards (CAT 5–7) & Cross Connect | sims:
### Cable categories
Ethernet cables are grouped into **categories (CAT)** by the data rate they support, from 100 Mbps up to 10 Gbps. For moving machine parts (**energy chains**), only specially designed, highly flexible cables should be used; ordinary fixed-installation cable cannot take the repeated bending.

| Category | Max speed | Frequency | Notes |
|---|---|---|---|
| **CAT 5** | 100 Mbps | 100 MHz | Older, widely installed |
| **CAT 5e** ("enhanced") | 1 Gbps | 100 MHz | Better electrical performance; used for 1000BASE-T |
| **CAT 6** | 1 Gbps reliably up to ~50 m (10 Gbps over short runs) | 250 MHz | Range extendable with switches |
| **CAT 6A** | 10 Gbps up to 100 m | 500 MHz | Individually shielded pairs; reliable even in motion |
| **CAT 7** | 10 Gbps | 600 MHz | **Each pair separately shielded + overall shield**; best EMC protection; two standard connector types; future-proof |

**Typical industrial uses:**
- CAT 5/5e: CNC machine tools, packaging machines, robotics, production lines.
- CAT 6/6A: high-resolution camera systems, fast packaging machines, pick-and-place, logistics systems with IP cameras.
- CAT 7: EMC-critical places (frequency converters, welding), railway equipment, robotics, assembly.

**Construction of a flexible industrial Ethernet cable (outside → in):** outer jacket (PUR) → overall banding (fleece) → **shield** (aluminium foil and/or tinned-copper braid; CAT 6A/7 also shield each pair) → banding foil → separating element/filler (TPE) → **core insulation** (TPE) → **conductor** (fine-stranded bare copper for flexibility); CAT 6/7 add a central **strain-relief** element.

### Cross connect
A **cross connection** is a **physical, hard-wired cable** that **directly links two termination points in a data centre** — e.g. two customers' servers, or a customer and a cloud provider. In **carrier-neutral colocation** data centres, cross connects let customers connect privately to many carriers, ISPs and cloud providers.

**Benefits:**
1. **Low latency** — private point-to-point link avoids the public Internet; good for voice, video, banking, trading, IoT.
2. **Increased reliability** — direct link, fewer failure points; often covered by the data centre's uptime SLA (e.g. 99.999%).
3. **High security** — data does not cross public networks.
4. **Supports interconnection** — easy to connect directly to the partners and providers a business needs.

**Cabling options for cross connects:**
- **CAT6** — up to 10 Gbps (short runs); **CAT6A** — 10 Gbps over 100 m, less crosstalk.
- **Coaxial** — durable, cheap, easy; for short connections inside the data centre.
- **Fibre optic** (single-mode and multi-mode) — fastest, least interference; most sought-after.
- **POTS** copper — traditional analog voice; suffers interference and weakens with distance.

### Hinglish
CAT number badha = speed/frequency badhi: CAT5 100 Mbps, 5e 1 Gbps (100 MHz), CAT6 250 MHz, 6A 10 Gbps @ 100 m (500 MHz), CAT7 10 Gbps (600 MHz, har pair alag shield). Cross connect = data centre mein do points ke beech seedha private cable: low latency, reliable, secure.

### Exam answer
**Cable standards:** CAT 5 (100 Mbps), CAT 5e (1 Gbps, 100 MHz), CAT 6 (1 Gbps up to ~50 m, 250 MHz), CAT 6A (10 Gbps up to 100 m, 500 MHz, shielded pairs) and CAT 7 (10 Gbps, 600 MHz, each pair individually shielded plus an overall shield). Higher categories give more bandwidth and better noise protection.

**Cross connect:** a direct, physical cable between two termination points in a data centre (e.g. a customer and a cloud provider). Benefits: low latency, high reliability, better security and easy interconnection with carriers. Cabling options: CAT6/6A, coaxial, optical fibre (single/multi-mode) and POTS.
