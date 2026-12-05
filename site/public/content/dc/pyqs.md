## p-23n-int-q2 | Internal Nov 2023 | U3 | 3 | topics: t-topology | sim:
### Q
Name the four basic network topologies, and cite an advantage of each type.
### A
The four basic physical network topologies are:
1. **Mesh Topology:** Dedicated point-to-point links connect every pair of devices ($n(n-1)/2$ links). *Advantage:* Fault-tolerant (one broken link does not bring down the network) and high privacy/security.
2. **Star Topology:** Each device has a dedicated link to a central controller (hub/switch). *Advantage:* Easy to install, reconfigure, and isolate faults (one broken cable affects only one node).
3. **Bus Topology:** A single backbone cable acts as a shared medium connected via drop lines and taps. *Advantage:* Least cabling cost and easy to install.
4. **Ring Topology:** Devices connect point-to-point in a closed loop passing signals sequentially. *Advantage:* Simple unidirectional repeaters and uniform access without a central hub.

## p-23d-int-q1 | Internal Dec 2023 | U1 | 5 | topics: t-capacity | sim: capacity?B=3000&snr=0&L=2
### Q
What is Nyquist signaling rate for noiseless channel? Consider a noiseless channel with a bandwidth of 3000 Hz transmitting a signal with two signal levels. Find the maximum bit rate for the channel.
### A
The **Nyquist bit rate** defines the theoretical maximum data rate of a **noiseless** channel of bandwidth $B$ (Hz) using $L$ discrete signal levels:
$$C = 2 B \log_2 L \quad (\text{bps})$$

**Given:** $B = 3000\text{ Hz}$, $L = 2$ signal levels.

$$C = 2 \times 3000 \times \log_2(2) = 6000 \times 1 = \boxed{6000\text{ bps (6 kbps)}}$$

## p-23d-int-q3 | Internal Dec 2023 | U2 | 5 | topics: t-line-coding | sim: linecode?code=polar&bits=01001110
### Q
What is Line Coding? Explain its characteristics.
### A
**Line coding** converts a sequence of bits into a digital signal (voltage pulses) for transmission over a line, chosen to avoid overlap and inter-symbol interference.

**Properties (characteristics) of a good line code:**
1. **Reduced bandwidth** for the bits carried.
2. **Efficient use of power** for a given bandwidth.
3. **Low probability of error.**
4. **Error detection** capability (bipolar codes can even help correct).
5. **Favourable power spectral density** — no DC/low-frequency component.
6. **Adequate timing content** so the receiver can recover the clock.
7. **Transparency** — long strings of 1s or 0s are avoided so sync is not lost.

Types: **unipolar**, **polar** and **bipolar**, each in NRZ and RZ forms.

## p-23e-q1a | End-sem 2023-24 | U2 | 2 | topics: t-dc-basics | sim:
### Q
MCQ: ____ are rules that govern a communication exchange. (1. Media, 2. Criteria, 3. Protocols, 4. All of the above)
### A
**3. Protocols** (a protocol defines syntax, semantics, and timing of communication).

## p-23e-q1b | End-sem 2023-24 | U2 | 2 | topics: t-modes | sim:
### Q
MCQ: A television broadcast is an example of ____ transmission. (1. Simplex, 2. Half-duplex, 3. Full-duplex, 4. automatic)
### A
**1. Simplex** (unidirectional communication from transmitter to TVs).

## p-23e-q1d | End-sem 2023-24 | U2 | 2 | topics: t-line-coding | sim:
### Q
MCQ: Unipolar, bipolar, and polar encoding are types of ____ encoding. (1. Digital to digital, 2. Digital to analog, 3. Analog to analog, 4. Analog to digital)
### A
**1. Digital to digital** (line coding schemes).

## p-23e-q1e | End-sem 2023-24 | U5 | 2 | topics: t-media | sim:
### Q
MCQ: The RG number gives us information about ____. (1. Twisted pair, 2. Coaxial Cables, 3. Optical fiber, 4. All of the above)
### A
**2. Coaxial Cables** (Radio Government ratings such as RG-58, RG-59, RG-11).

## p-23e-q1f | End-sem 2023-24 | U3 | 2 | topics: t-mux | sim:
### Q
MCQ: Which multiplexing technique transmits analog signals? (1. FDM, 2. Synchronous TDM, 3. Asynchronous TDM, 4. 2 and 3)
### A
**1. FDM** (Frequency-Division Multiplexing combines analog signals into distinct frequency bands).

## p-23e-q1g | End-sem 2023-24 | U4 | 2 | topics: t-error-detection | sim:
### Q
MCQ: Which error detection method consists of just one redundant bit per data unit? (1. VRC, 2. LRC, 3. CRC, 4. checksum)
### A
**1. VRC** (Vertical Redundancy Check / simple parity check appends 1 parity bit per data unit).

## p-23e-q1h | End-sem 2023-24 | U3 | 2 | topics: t-pcm | sim:
### Q
MCQ: The Nyquist theorem specifies the minimum sampling rate to be ____. (1. equal to the lowest frequency of a signal, 2. equal to the highest frequency of a signal, 3. twice the bandwidth of a signal, 4. twice the highest frequency of a signal)
### A
**4. twice the highest frequency of a signal** ($f_s \ge 2 f_{\max}$).

## p-23e-q1i | End-sem 2023-24 | U5 | 2 | topics: t-media | sim:
### Q
MCQ: Radio communication frequencies range from ____. (1. 3 KHz to 300 KHz, 2. 300 KHz to 3 GHz, 3. 3 KHz to 300 GHz, 4. 3 KHz to 3000 GHz)
### A
**3. 3 KHz to 300 GHz** (Forouzan classifies electromagnetic waves from 3 kHz to 300 GHz as radio waves and microwaves used for wireless radio communication).

## p-23e-q1j | End-sem 2023-24 | U1 | 2 | topics: t-bandwidth-bitrate | sim:
### Q
MCQ: If the bandwidth of a signal is 5 KHz and the lowest frequency is 52 KHz, what is the highest frequency? (1. 5 KHz, 2. 10 KHz, 3. 47 KHz, 4. 57 KHz)
### A
**4. 57 KHz** ($B = f_{\max} - f_{\min} \implies f_{\max} = 52 + 5 = 57\text{ KHz}$).

## p-23e-q2a | End-sem 2023-24 | U2 | 4 | topics: t-dc-basics | sim:
### Q
Identify the five components of a data communications system.
### A
A data communications system consists of five components:
1. **Message:** The information (text, numbers, images, audio, video) to be communicated.
2. **Sender:** The device that generates and sends the data message (computer, phone, camera).
3. **Receiver:** The device that receives the message.
4. **Transmission Medium:** The physical path through which the message travels (twisted-pair, coaxial, fiber-optic cable, or radio waves).
5. **Protocol:** A set of agreed-upon rules (syntax, semantics, timing) governing the communication exchange.

## p-23e-q2c | End-sem 2023-24 | U1 | 4 | topics: t-capacity | sim: capacity?B=20000&snr=10000&L=2
### Q
What is the theoretical capacity of a channel in each of the following cases:
a. Bandwidth: $20\text{ KHz}$, $\text{SNR}_{\text{dB}} = 40$
b. Bandwidth: $200\text{ KHz}$, $\text{SNR}_{\text{dB}} = 4$
c. Bandwidth: $1\text{ MHz}$, $\text{SNR}_{\text{dB}} = 20$
### A
Using Shannon's capacity theorem $C = B \log_2(1 + \text{SNR})$, where $\text{SNR} = 10^{\text{SNR}_{\text{dB}}/10}$:

**a.** $B = 20{,}000\text{ Hz}$, $\text{SNR}_{\text{dB}} = 40 \implies \text{SNR} = 10^{40/10} = 10{,}000$:
$$C = 20{,}000 \times \log_2(10{,}001) = 20{,}000 \times 13.28786 \approx \boxed{265.76\text{ kbps (265,757 bps)}}$$

**b.** $B = 200{,}000\text{ Hz}$, $\text{SNR}_{\text{dB}} = 4 \implies \text{SNR} = 10^{0.4} \approx 2.51189$:
$$C = 200{,}000 \times \log_2(3.51189) = 200{,}000 \times 1.81225 \approx \boxed{362.45\text{ kbps (362,449 bps)}}$$

**c.** $B = 1{,}000{,}000\text{ Hz}$, $\text{SNR}_{\text{dB}} = 20 \implies \text{SNR} = 10^{20/10} = 100$:
$$C = 1{,}000{,}000 \times \log_2(101) = 1{,}000{,}000 \times 6.65821 \approx \boxed{6.658\text{ Mbps (6,658,211 bps)}}$$

## p-23e-q3a | End-sem 2023-24 | U2 | 4 | topics: t-line-coding | sim: linecode?code=polar&bits=01001110
### Q
Explain any 3 line coding scheme.
### A
1. **Polar NRZ-L (Non-Return-to-Zero Level):** Uses two constant voltage levels across each bit duration (`0` $\to +V$, `1` $\to -V$). Simple and requires $B_{\min} = N/2$, but lacks self-synchronization on long runs of identical bits.
2. **Manchester Encoding:** Transitions at the **middle** of every bit interval (`0` $\to +V$ to $-V$, `1` $\to -V$ to $+V$ in Forouzan). Eliminates DC component and provides built-in clock synchronization, at the cost of doubling minimum bandwidth ($B_{\min} = N$).
3. **Bipolar AMI (Alternate Mark Inversion):** Uses three levels ($+V, 0, -V$). Binary `0` stays at $0\text{ V}$, while successive `1`s alternate between $+V$ and $-V$. Has zero DC component and provides basic error detection on polarity violations.

## p-23e-q3b | End-sem 2023-24 | U2 | 4 | topics: t-modes | sim:
### Q
List three different techniques in serial transmission and explain the difference.
### A
The three techniques in serial transmission are **Asynchronous**, **Synchronous**, and **Isochronous** transmission:

| Feature | Asynchronous | Synchronous | Isochronous |
|---|---|---|---|
| Framing unit | 1 byte (with start `0` & stop `1` bits) | Large multi-byte frames with sync flag | Fixed continuous stream |
| Timing / Gaps | Variable idle gaps between bytes | No gaps; shared clock/preamble | Constant inter-frame timing |
| Overhead | High (2+ extra bits per 8 bits) | Very low overhead | Optimized for constant delay |
| Use case | Keyboards, low-speed terminals | High-speed network links | Real-time audio & video |

## p-23e-q4a | End-sem 2023-24 | U3 | 4 | topics: t-mux | sim:
### Q
What is multiplexing? Explain frequency division multiplexing in detail.
### A
**Multiplexing** is the set of techniques that allows **simultaneous transmission of multiple signals** across a single shared high-bandwidth physical link using a **Multiplexer (MUX)** at the sender and a **Demultiplexer (DEMUX)** at the receiver.

**Frequency-Division Multiplexing (FDM):**
- An **analog** multiplexing technique applied when the link's bandwidth exceeds the combined bandwidths of the input signals.
- Each input signal modulates a distinct carrier frequency ($f_1, f_2, \dots, f_n$), creating separate non-overlapping frequency channels combined onto the medium.
- **Guard bands** (unused frequency strips) separate adjacent channels to prevent interference/crosstalk.
- **Applications:** Analog AM/FM radio broadcasting, cable television, first-generation cellular telephony.

```text
Ch1(f1)-\
Ch2(f2)--[MUX]===(Guard bands sep f1,f2,f3)===[DEMUX]->Chs
Ch3(f3)-/
```

## p-23e-q4b | End-sem 2023-24 | U3 | 4 | topics: t-topology | sim:
### Q
What is meant by Network Topology? Draw and explain the structure of all Multipoint Topologies.
### A
**Network Topology** refers to the geometric/physical layout of links and nodes in a network. A **multipoint topology** is one where multiple devices share a common communication medium or central distribution architecture—primarily **Bus** (true multipoint cable) and **Star** / **Ring** (multipoint access over shared hub or ring loop):

```text
Bus:  [PC1]   [PC2]   [PC3]
        |       |       |
      ==*=======*=======*== (Terminators at both ends)

Star: [PC1] -- [Hub] -- [PC2]
                 |
               [PC3]
```
- **Bus Topology:** One shared backbone cable; taps and drop lines connect stations; terminators absorb signals at both ends to prevent reflections.
- **Star Topology:** All stations connect to a central hub; in a passive/broadcast hub network, frames are broadcast to all nodes (multipoint logical medium).

## p-23e-q4c | End-sem 2023-24 | U3 | 4 | topics: t-pcm | sim:
### Q
Explain Pulse Code Modulation in detail.
### A
**Pulse Code Modulation (PCM)** converts an analog signal into a digital bit stream.
```text
Analog -> [LPF] -> [Sampler] -> [Quantizer] -> [Encoder] ~~ [Regenerative repeaters] ~~ [Decoder] -> [Reconstruction filter] -> Analog
```
1. **Low-pass (anti-aliasing) filter:** removes frequencies above the highest wanted frequency $W$.
2. **Sampler:** takes samples at $f_s \ge 2W$ (Nyquist rate) so the signal can be rebuilt.
3. **Quantizer:** rounds each sample to the nearest of $L$ levels (introduces quantization noise).
4. **Encoder:** converts each level into an $n = \log_2 L$-bit code; bit rate $= f_s \times n$.
5. **Regenerative repeaters:** rebuild clean pulses along the channel.
6. **Decoder:** converts codes back to quantized levels.
7. **Reconstruction filter:** low-pass filter that smooths the pulses into the analog output.

Example: 4 kHz voice → $f_s = 8000$/s, 8 bits/sample → 64 kbps.

## p-23e-q5a | End-sem 2023-24 | U4 | 4 | topics: t-switching | sim:
### Q
What are the types of switching? Explain datagram packet switching in detail.
### A
The three types of switching are **message switching**, **circuit switching** and **packet switching**.
- **Message switching:** the whole message is stored at each intermediate node and then forwarded (store-and-forward); no dedicated path.
- **Circuit switching:** a dedicated path is reserved before transmission for the whole session (telephone network).
- **Packet switching:** the message is divided into packets.

**Datagram packet switching** is packet switching in which every packet is treated independently:
- Each packet carries part of the message and the **destination address**.
- Each switch/router forwards every packet on its own, so packets of the same message may take **different paths** and arrive **out of order**.
- The destination **reassembles** the packets into the original message.
- No dedicated path is set up, so links are shared efficiently; this is how the Internet works. *(Analogy: a book sent chapter by chapter by different couriers and reassembled at the destination.)*

## p-23e-q5b | End-sem 2023-24 | U4 | 4 | topics: t-error-detection | sim: crc?data=1101011011&gen=10011
### Q
A bit stream `1101011011` is transmitted using the standard CRC method. The generator polynomial is $x^4+x+1$. What is the actual bit string transmitted?
### A
**Given:** Dataword $= 1101011011$, Generator $G(x) = x^4 + x + 1 \implies 10011$ (5 bits, degree $r = 4$).

**Step 1:** Append $r = 4$ zeros to dataword $\implies 11010110110000$.

**Step 2:** Divide `11010110110000` by `10011` using modulo-2 (XOR) division:
```text
          1100001010
        ----------------
10011 ) 11010110110000
        10011
        -----
         10011
         10011
         -----
          000011011
              10011
              -----
               10000
               10011
               -----
                001100  (remainder 1110 after final shifts)
```
Exact 4-bit remainder:
- `11010 ^ 10011 = 01001` $\to$ bring down `1` $\to$ `10011 ^ 10011 = 00000`
- Bring down `10110`: `10110 ^ 10011 = 00101`
- Bring down `00`: `10100 ^ 10011 = 00111`
- Bring down `0`: `01110` $\to$ remaining bits `1110`.
Remainder $= 1110$.

**Step 3:** Replace the 4 appended zeros with remainder `1110`:
$$\text{Transmitted bit string} = \boxed{11010110111110}$$

## p-23e-q5c | End-sem 2023-24 | U4 | 4 | topics: t-error-detection | sim:
### Q
Assuming even parity, find the parity bit for each of the following data units:
a. `1001011`
b. `0001100`
c. `1000000`
d. `1110111`
### A
Under **even parity**, the total number of `1`s (including the parity bit) must be **even**:
- **a. `1001011`:** Contains four `1`s (already even) $\implies$ parity bit $= \boxed{0}$
- **b. `0001100`:** Contains two `1`s (already even) $\implies$ parity bit $= \boxed{0}$
- **c. `1000000`:** Contains one `1` (odd) $\implies$ parity bit $= \boxed{1}$
- **d. `1110111`:** Contains six `1`s (already even) $\implies$ parity bit $= \boxed{0}$

## p-23e-q6a | End-sem 2023-24 | U5 | 4 | topics: t-media | sim:
### Q
Explain Coaxial cable along with its performance and applications.
### A
**Coaxial Cable** consists of a central solid copper core surrounded by an insulating dielectric layer, an outer braided metallic mesh/foil conductor (serving as both return path and EMI shield), and an outer plastic jacket. Identified by **RG (Radio Government) numbers**: RG-59 (75 $\Omega$), RG-58 (50 $\Omega$), RG-11 (50 $\Omega$).

- **Performance:** Supports higher frequencies and data rates than twisted pair (hundreds of MHz) with stronger noise immunity, though attenuation increases steeply at very high frequencies, requiring repeaters for long runs.
- **Applications:** Cable TV (CATV) distribution, broadband internet access, legacy 10BASE2/10BASE5 Ethernet, and RF/antenna feeds.

## p-23e-q6b | End-sem 2023-24 | U5 | 4 | topics: t-media | sim:
### Q
Explain the different unguided media in detail.
### A
**Unguided (wireless) media** propagate electromagnetic waves without a physical conductor across three main bands:
1. **Radio Waves ($3\text{ kHz} - 1\text{ GHz}$):** Omnidirectional propagation; can penetrate walls and travel long distances via ground or sky propagation. Used in AM/FM radio, cordless phones, and IoT sensors.
2. **Microwaves ($1\text{ GHz} - 300\text{ GHz}$):** Unidirectional **line-of-sight** beams focused using parabolic dish or horn antennas; blocked by buildings/rain fade at high frequencies. Used in cellular backhaul, satellite links, and Wi-Fi.
3. **Infrared ($300\text{ GHz} - 400\text{ THz}$):** Short-range line-of-sight communication; cannot penetrate solid walls (no interference across rooms). Used in remote controls and IrDA links.

## p-23e-q6c | End-sem 2023-24 | U1 | 4 | topics: t-impairments | sim:
### Q
Write down three causes of impairment in transmission media.
### A
The three causes of transmission impairment are:
1. **Attenuation:** Gradual loss of signal energy over distance due to medium resistance ($\text{dB} = 10\log_{10}(P_2/P_1)$). Compensated using amplifiers or repeaters.
2. **Distortion:** Alteration of a composite signal's shape because different frequency components propagate at slightly different speeds and arrive with shifted phase relationships.
3. **Noise:** Unwanted random signals (thermal noise, induced noise from motors, crosstalk between adjacent wires, impulse spikes) that corrupt the transmitted signal.

## p-25a-ct1-q1 | CT-1 Aug 2025 | U1 | 5 | topics: t-baseband | sim: linecode?code=manchester&bits=01100110
### Q
Encode the bit sequence `"01100110"` using Manchester and Differential Manchester encoding.
### A
> Your Module I notes use the opposite Manchester convention (**1 = high→low, 0 = low→high**). Either is accepted if you state the convention you use.

Using Forouzan's convention:
- **Manchester:** Mid-bit transition in every bit: **`0` = High-to-Low (`+V -> -V`)**, **`1` = Low-to-High (`-V -> +V`)**.
- **Differential Manchester:** Always a mid-bit transition; **`0` = transition at bit start**, **`1` = no transition at bit start** (assume initial level starts at `+V` before bit 1).

```text
Bits:           | 0  | 1  | 1  | 0  | 0  | 1  | 1  | 0  |
Manchester:     |+ - |- + |- + |+ - |+ - |- + |- + |+ - |
Diff. Man.:     |- + |+ - |- + |+ - |- + |+ - |- + |+ - |
 (start=+V)      ^tr  no   no   ^tr  ^tr  no   no   ^tr
```
- **Manchester levels (half-bits):** `(+,-), (-,+), (-,+), (+,-), (+,-), (-,+), (-,+), (+,-)`
- **Diff. Manchester levels (half-bits, starting from `+V`):** `(-,+), (+,-), (-,+), (+,-), (-,+), (+,-), (-,+), (+,-)`

## p-25a-ct1-q2 | CT-1 Aug 2025 | U3 | 5 | topics: t-pcm,t-capacity | sim:
### Q
An analog voice signal has a frequency range of $400\text{ Hz}$ to $4{,}400\text{ Hz}$. To convert this analog signal into a digital signal, we sample it using the Nyquist rate and represent each sample with 8 bits.
a) What is the data rate of the converted digital voice signal?
b) If we transmit this digital signal through a channel (transmission medium) with a capacity equal to the generated digital signal, what is the minimum signal-to-noise ratio (SNR) at the receiver needed to recover the transmitted signal with a very small probability of error?
### A
**Part (a) Data Rate:**
- Highest frequency $f_{\max} = 4{,}400\text{ Hz}$.
- Nyquist sampling rate: $f_s = 2 f_{\max} = 2 \times 4400 = 8{,}800\text{ samples/s}$.
- Bits per sample $n_b = 8\text{ bits}$.
$$R = f_s \times n_b = 8800 \times 8 = \boxed{70{,}400\text{ bps (70.4 kbps)}}$$

**Part (b) Minimum SNR:**
Channel bandwidth $B = 4400 - 400 = 4{,}000\text{ Hz}$. Setting Shannon capacity $C = R = 70{,}400\text{ bps}$:
$$B \log_2(1 + \text{SNR}) = 70{,}400 \implies \log_2(1 + \text{SNR}) = \frac{70{,}400}{4000} = 17.6$$
$$\text{SNR} = 2^{17.6} - 1 \approx \boxed{198{,}667 \;\;(\text{or } \approx 52.98\text{ dB})}$$
*(Note: If low-pass channel bandwidth $B = f_{\max} = 4400\text{ Hz}$ is used, $\log_2(1+\text{SNR}) = 16 \implies \text{SNR} = 2^{16}-1 = 65{,}535 \approx 48.16\text{ dB}$.)*

## p-25o-ct2-q1 | CT-2 Oct 2025 | U4 | 5 | topics: t-error-correction | sim: hamming?data=1011
### Q
A 7-bit sequence is transmitted using Hamming code. The receiver received the bit sequence `110011100101`. It was found that, there is a single bit error in the received sequence. Find the actual transmitted bit sequence.
### A
*(Note: The received codeword `110011100101` has **12 bits**—corresponding to an 8-bit dataword + 4 Hamming parity bits at positions $1, 2, 4, 8$; "7-bit" in the prompt is a slight paper typo for 8-bit data.)*

Numbering bit positions $1$ to $12$ (even parity, left-to-right `pos 1..12` = `1 1 0 0 1 1 1 0 0 1 0 1`):
- $C_1$ (positions $1, 3, 5, 7, 9, 11$): $1 \oplus 0 \oplus 1 \oplus 1 \oplus 0 \oplus 0 = 1$
- $C_2$ (positions $2, 3, 6, 7, 10, 11$): $1 \oplus 0 \oplus 1 \oplus 1 \oplus 1 \oplus 0 = 0$
- $C_4$ (positions $4, 5, 6, 7, 12$): $0 \oplus 1 \oplus 1 \oplus 1 \oplus 1 = 0$
- $C_8$ (positions $8, 9, 10, 11, 12$): $0 \oplus 0 \oplus 1 \oplus 0 \oplus 1 = 0$

Syndrome $(C_8 C_4 C_2 C_1)_2 = (0001)_2 = \mathbf{1}$.
Flipping bit at **position 1** (`1 -> 0`) gives the corrected transmitted codeword:
$$\boxed{010011100101}$$
*(Using right-to-left 1-based numbering `12..1` yields the same syndrome $0001_2 = 1$, flipping the rightmost bit to `110011100100`.)*

## p-25e-q1 | End-sem 2025-26 | U1 | 1 | topics: t-signals | sim:
### Q
Differentiate analog and digital signals.
### A
An **analog signal** has continuously varying amplitude over time (infinite values), whereas a **digital signal** takes only a finite set of discrete amplitude levels.

## p-25e-q2 | End-sem 2025-26 | U1 | 1 | topics: t-bandwidth-bitrate | sim:
### Q
Define the term bit rate.
### A
**Bit rate** is the number of bits transmitted per second over a communication channel, measured in **bits per second (bps)**.

## p-25e-q3 | End-sem 2025-26 | U1 | 1 | topics: t-impairments | sim:
### Q
Write a short note on attenuation and distortion.
### A
**Attenuation** is the loss of signal energy over distance due to medium resistance (compensated by amplifiers/repeaters). **Distortion** is the change in shape of a composite signal caused by different frequency components traveling at different propagation speeds.

## p-25e-q4 | End-sem 2025-26 | U1 | 1 | topics: t-capacity | sim: capacity?B=3000&snr=0&L=2
### Q
Define the Nyquist bit rate and state its corresponding formula.
### A
The **Nyquist bit rate** is the theoretical maximum data rate for a **noiseless** channel of bandwidth $B$ (Hz) with $L$ signal levels: $C = 2 B \log_2 L\text{ bps}$.

## p-25e-q5 | End-sem 2025-26 | U2 | 1 | topics: t-modes | sim:
### Q
Differentiate between synchronous transmission and asynchronous transmission.
### A
**Asynchronous transmission** sends 1 byte at a time framed by start/stop bits with variable idle gaps, whereas **synchronous transmission** sends continuous streams of multi-byte frames timed by a shared clock without start/stop bits per byte.

## p-25e-q6 | End-sem 2025-26 | U2 | 1 | topics: t-line-coding | sim:
### Q
Classify the various line coding schemes used in data communication.
### A
Line coding schemes are classified into three types, each with an NRZ and an RZ form:
1. **Unipolar** (on-off keying) — Unipolar NRZ and Unipolar RZ: 1 = +V pulse, 0 = no pulse.
2. **Polar** — Polar NRZ and Polar RZ: 1 = +V, 0 = −V.
3. **Bipolar** (duo-binary, AMI) — Bipolar NRZ and Bipolar RZ: 0 = 0 V, successive 1s alternate +V and −V.

## p-25e-q7 | End-sem 2025-26 | U3 | 1 | topics: t-mux | sim:
### Q
List the advantages of time-division multiplexing (TDM) over frequency-division multiplexing (FDM).
### A
TDM eliminates analog guard bands, uses simpler digital circuitry (no per-channel analog modulators/filters), offers lower crosstalk, and dynamically allocates slots efficiently in statistical TDM.

## p-25e-q8 | End-sem 2025-26 | U4 | 1 | topics: t-error-detection | sim:
### Q
State the purpose of cyclic redundancy check (CRC) in error detection.
### A
**CRC** appends a modulo-2 polynomial division remainder to data frames so the receiver can reliably detect single-bit, double-bit, odd-numbered, and long **burst errors** with very high accuracy.

## p-25e-q9 | End-sem 2025-26 | U2 | 1 | topics: t-line-coding | sim:
### Q
Explain the differences between unipolar, polar, and bipolar encoding schemes.
### A
**Unipolar** uses one polarity ($+V$ and $0$), **Polar** uses two opposite polarities ($+V$ and $-V$), and **Bipolar** uses three voltage levels ($+V, 0, -V$) with alternating polarity for `1`s to eliminate DC.

## p-25e-q10 | End-sem 2025-26 | U2 | 1 | topics: t-modes | sim:
### Q
Describe the fundamental differences between simplex, half-duplex, and full-duplex modes of communication.
### A
**Simplex** is strictly one-way; **Half-duplex** allows two-way traffic one direction at a time; **Full-duplex** allows simultaneous two-way transmission.

## p-25e-q11a | End-sem 2025-26 | U1 | 10 | topics: t-capacity | sim: capacity?B=8000&snr=0&L=2
### Q
Your Wi-Fi confidently boasts: "I have $8\text{ kHz}$ bandwidth and only two signal levels!" Using Nyquist's formula, find out its maximum bit rate.
### A
**Given:** $B = 8\text{ kHz} = 8000\text{ Hz}$, $L = 2$ signal levels.

By Nyquist's noiseless channel formula:
$$C = 2 B \log_2 L = 2 \times 8000 \times \log_2(2) = 16{,}000 \times 1 = \boxed{16{,}000\text{ bps (16 kbps)}}$$

## p-25e-q11b | End-sem 2025-26 | U1 | 10 | topics: t-capacity | sim: capacity?B=15000&snr=0&L=4
### Q
A noiseless channel has bandwidth of $15\text{ kHz}$ and uses $4$ signal levels. Using Nyquist's theorem, calculate the maximum data rate. Is this speed enough to load cat memes from the early 2000s?
### A
**Given:** $B = 15\text{ kHz} = 15{,}000\text{ Hz}$, $L = 4$ signal levels.

By Nyquist's theorem:
$$C = 2 B \log_2 L = 2 \times 15{,}000 \times \log_2(4) = 30{,}000 \times 2 = \boxed{60{,}000\text{ bps (60 kbps)}}$$

**Verdict:** Yes—$60\text{ kbps}$ slightly exceeds a classic $56\text{ kbps}$ dial-up modem, so loading a small early-2000s compressed cat meme ($\sim 50\text{ KB}$) takes only about 7 seconds.

## p-25e-q12a | End-sem 2025-26 | U1 | 10 | topics: t-capacity | sim: capacity?B=2000000&snr=50&L=2
### Q
A communication channel flexes that it has a bandwidth of $2\text{ MHz}$ and an SNR of $50$. Using Shannon's theorem, compute its maximum data capacity. Then decide whether this channel can stream Netflix in 4K glory or if you'll be stuck watching blurry videos that look like they were filmed with a potato.
### A
**Given:** $B = 2\text{ MHz} = 2 \times 10^6\text{ Hz}$, $\text{SNR} = 50$ (linear ratio).

By Shannon's theorem:
$$C = B \log_2(1 + \text{SNR}) = 2 \times 10^6 \times \log_2(1 + 50) = 2 \times 10^6 \times \log_2(51)$$
$$\log_2(51) = \frac{\ln 51}{\ln 2} \approx 5.672425$$
$$C = 2 \times 10^6 \times 5.672425 \approx \boxed{11.345\text{ Mbps (11,344,851 bps)}}$$

**Verdict:** 4K streaming on Netflix requires around $15\text{–}25\text{ Mbps}$. At $\sim 11.34\text{ Mbps}$ maximum theoretical capacity, this channel **cannot reliably stream 4K**, though it easily handles smooth 1080p HD video (not potato quality!).

## p-25e-q12b | End-sem 2025-26 | U1 | 10 | topics: t-baseband | sim: linecode?code=manchester2&bits=01001110
### Q
Why is Manchester encoding like a Bollywood dance routine? Every bit has a transition—calculate the extra bandwidth needed for a $2\text{ Mbps}$ Manchester-encoded signal compared to NRZ.
### A
In **NRZ** (NRZ-L/NRZ-I), each signal element encodes 1 bit ($r = 1$), and the worst-case alternating pattern `0101...` produces one cycle per 2 bits:
$$B_{\min,\text{NRZ}} = \frac{N}{2} = \frac{2\text{ Mbps}}{2} = 1\text{ MHz}$$

In **Manchester encoding**, every bit contains a guaranteed **mid-bit transition** ($r = \frac{1}{2}$ bit per signal element), so a run of identical bits `1111...` produces one full cycle per bit:
$$B_{\min,\text{Manchester}} = N = 2\text{ MHz}$$

$$\text{Extra bandwidth required} = B_{\min,\text{Manchester}} - B_{\min,\text{NRZ}} = 2\text{ MHz} - 1\text{ MHz} = \boxed{1\text{ MHz (100\% increase)}}$$

## p-25e-q13a | End-sem 2025-26 | U2 | 10 | topics: t-line-coding | sim: linecode?code=rz&bits=01001110
### Q
A $2\text{ Mbps}$ data stream is encoded using RZ (Return-to-Zero). Calculate the minimum bandwidth required. Then justify whether this bandwidth is more disciplined than a class that becomes silent only when the teacher enters.
### A
In **Polar RZ**, every bit uses **two signal elements** (first half at $+V$ or $-V$, second half returning to $0\text{ V}$), so $r = \frac{1}{2}$ data elements per signal element ($S = 2N$ baud in worst/typical case, average $c = \frac{1}{2}$ gives $B_{\min} = c \cdot N / r = N$):
$$B_{\min,\text{RZ}} = N = \boxed{2\text{ MHz}}$$

**Justification:** Yes—because the signal deterministically returns to `0 V` in the middle of **every single bit**, it enforces strict self-synchronization and zero baseline ambiguity at every bit interval rather than waiting for an external cue, at the price of doubling bandwidth compared to NRZ ($1\text{ MHz}$).

## p-25e-q13b | End-sem 2025-26 | U1 | 10 | topics: t-signals | sim:
### Q
(b) Explain the differences between time-domain representation and frequency-domain representation of a signal. [5]
(c) Define attenuation, distortion, and noise. Discuss how each affects data transmission quality. [5]
### A
**Part (b) Time-Domain vs Frequency-Domain Representation:**
| Aspect | Time-Domain | Frequency-Domain |
|---|---|---|
| Axes | Amplitude ($y$) vs Time ($x$) | Peak Amplitude ($y$) vs Frequency ($x$) |
| Shows | Instantaneous signal shape & phase | Component frequencies & amplitudes |
| Bandwidth visibility | Hard to read directly | Immediately visible ($f_{\max} - f_{\min}$) |
| Composite signal | Single summed wavy curve | Discrete vertical spikes (or continuous envelope) |

**Part (c) Transmission Impairments:**
1. **Attenuation:** Signal energy loss over distance. *Effect:* Reduces SNR and makes weak pulses unreadable at the receiver (fixed by amplifiers/repeaters).
2. **Distortion:** Varying propagation delays across frequency components of a composite signal. *Effect:* Pulse spreading / inter-symbol interference (ISI) causing bit errors.
3. **Noise:** Unwanted random energy (thermal, induced, crosstalk, impulse). *Effect:* Directly corrupts voltage levels and flips received bits.

## p-25e-q14a | End-sem 2025-26 | U4 | 10 | topics: t-error-detection | sim: crc?data=100100&gen=1101
### Q
A data frame of $1000$ bits uses CRC with a $4$-bit divisor. How many redundancy bits are added? Decide if this overhead feels like adding 5 extra assignments when you already can't finish the first one.
### A
For CRC with an $n$-bit divisor (representing a generator polynomial of degree $r = n - 1$), the number of appended redundancy (CRC) bits equals $n - 1$:
- Divisor length $n = 4$ bits $\implies$ Redundancy bits $r = 4 - 1 = \boxed{3\text{ bits}}$
- Total transmitted frame $= 1000 + 3 = 1003\text{ bits}$.
- **Overhead percentage:** $\frac{3}{1003} \times 100\% \approx \boxed{0.299\%}$

**Verdict:** Not at all like 5 extra assignments! Adding just 3 check bits ($< 0.3\%$ overhead) to a 1000-bit frame is tiny and buys strong burst-error detection.

## p-25e-q14b | End-sem 2025-26 | U4 | 10 | topics: t-error-detection | sim: crc?data=1010011&gen=1101
### Q
(a) A receiver obtains the codeword `1010011101`, which was encoded using CRC divisor `1101`. [5]
(b) Perform CRC checking and determine whether the received frame contains an error. [5]
### A
Divide the received 10-bit codeword `1010011101` by the 4-bit divisor `1101` using modulo-2 (XOR) division:
```text
        1110001
       -----------
1101 ) 1010011101
       1101
       ----
        1110
        1101
        ----
         0111
         0000
         ----
          1111
          1101
          ----
           0101
           0000
           ----
            1010
            1101  <-- wait: MSB is 1, so XOR 1101:
```
Let's trace every step left-to-right cleanly:
1. `1010 ^ 1101 = 0111`, bring down `0` $\to$ `1110`
2. `1110 ^ 1101 = 0011`, bring down `11` $\to$ `1111`
3. `1111 ^ 1101 = 0010`, bring down `0` $\to$ `0100` (leading 0, bring down `1`) $\to$ `1001`
4. `1001 ^ 1101 = 0100`? Wait—carefully:
   - `1010011101`: positions `0..9`
   - pos 0..3: `1010 ^ 1101 = 0111`
   - pos 4 (`0`): `1110 ^ 1101 = 0011`
   - pos 5 (`1`): `0111` (MSB 0)
   - pos 6 (`1`): `1111 ^ 1101 = 0010`
   - pos 7 (`1`): `0101` (MSB 0)
   - pos 8 (`0`): `1010 ^ 1101 = 0111`
   - pos 9 (`1`): `1111 ^ 1101 = 0010` $\to$ **3-bit remainder = `010`**!

Since the syndrome/remainder is **`010` $\ne$ `000`**, the received frame **$\boxed{\text{CONTAINS AN ERROR}}$** and must be rejected/retransmitted.

## p-25e-q15a | End-sem 2025-26 | U5 | 10 | topics: t-media | sim:
### Q
(a) Differentiate between guided and unguided transmission media, giving suitable examples of each. [5]
(b) Explain the key differences among Category 5, Category 6, and Category 7 cables with respect to structure, bandwidth, and applications. [5]
### A
**Part (a) Guided vs Unguided Media:**
| Criterion | Guided Media | Unguided Media |
|---|---|---|
| Medium | Solid physical conductor/waveguide | Free space / air (electromagnetic waves) |
| Directionality | Confined along cable path | Omnidirectional or line-of-sight beam |
| Security & Interference | High security, low EMI (highest in fiber) | Susceptible to eavesdropping & interference |
| Examples | Twisted-pair, Coaxial cable, Optical fiber | Radio waves, Microwaves, Infrared |

**Part (b) Category 5 vs Category 6 vs Category 7 Cables:**
| Feature | Cat 5 | Cat 6 | Cat 7 |
|---|---|---|---|
| Structure | 4 UTP pairs, looser twists | Tighter twists + central plastic spline | Individually shielded pairs + overall braided shield (S/FTP) |
| Max Bandwidth | $100\text{ MHz}$ | $250\text{ MHz}$ | $600\text{ MHz}$ |
| Typical Speed | $100\text{ Mbps}$ (up to $1\text{ Gbps}$) | $1\text{ Gbps}$ ($10\text{ Gbps}$ up to $55\text{ m}$) | $10\text{ Gbps}$ (up to $100\text{ m}$) |
| Applications | Legacy Fast Ethernet LANs | Modern office/campus Gigabit LANs | High-EMI data centers & backbones |

## p-25e-q15b | End-sem 2025-26 | U4 | 10 | topics: t-error-correction | sim: hamming?data=1011
### Q
(a) Use the standard Hamming (7,4) code with parity bits at positions 1, 2, 4 (positions counted from 1). [3]
(b) Let the 4 data bits be $d_3\,d_2\,d_1\,d_0 = 1\,0\,1\,1$. Construct the 7-bit transmitted Hamming code (calculate parity bits for even parity). [3]
(c) Suppose a single-bit error flips the bit at position 3 (the bit at index 3 becomes the opposite). Show how the receiver computes the syndrome, identifies the error position, and corrects the bit. (Show parity-check calculations and corrected codeword.) [4]
### A
**Part (a) Bit Layout (1-based positions `1..7` left-to-right):**
$$\text{Positions: } 1(P_1)\;\; 2(P_2)\;\; 3(d_3)\;\; 4(P_4)\;\; 5(d_2)\;\; 6(d_1)\;\; 7(d_0)$$

**Part (b) Constructing the 7-bit Hamming Code ($d_3 d_2 d_1 d_0 = 1\,0\,1\,1$):**
Place data bits at `3, 5, 6, 7`: `_ _ 1 _ 0 1 1`.
Compute even parity bits:
- $P_1$ (checks positions `1, 3, 5, 7`): $P_1 \oplus d_3 \oplus d_2 \oplus d_0 = 0 \implies P_1 = 1 \oplus 0 \oplus 1 = \mathbf{0}$
- $P_2$ (checks positions `2, 3, 6, 7`): $P_2 \oplus d_3 \oplus d_1 \oplus d_0 = 0 \implies P_2 = 1 \oplus 1 \oplus 1 = \mathbf{1}$
- $P_4$ (checks positions `4, 5, 6, 7`): $P_4 \oplus d_2 \oplus d_1 \oplus d_0 = 0 \implies P_4 = 0 \oplus 1 \oplus 1 = \mathbf{0}$

$$\text{Transmitted 7-bit codeword} = \boxed{0110011}$$

**Part (c) Error at Position 3 & Syndrome Correction:**
Flipping position 3 (`1 -> 0`) gives received word: **`0 1 0 0 0 1 1`**.
Recompute even-parity checks:
- $C_1$ (pos `1, 3, 5, 7`): $0 \oplus 0 \oplus 0 \oplus 1 = \mathbf{1}$
- $C_2$ (pos `2, 3, 6, 7`): $1 \oplus 0 \oplus 1 \oplus 1 = \mathbf{1}$
- $C_4$ (pos `4, 5, 6, 7`): $0 \oplus 0 \oplus 1 \oplus 1 = \mathbf{0}$

$$\text{Syndrome } S = (C_4 C_2 C_1)_2 = (011)_2 = \boxed{3}$$
The syndrome identifies **position 3** as the erroneous bit. Flipping bit 3 (`0 -> 1`) restores the exact transmitted codeword **`0110011`** (data `1011`).

# Frequency
| Topic | Times asked | Papers |
|---|---|---|
| t-capacity | 7 | Internal Dec 2023 (Q1), End-sem 2023-24 (Q2C), CT-1 Aug 2025 (Q2), End-sem 2025-26 (Q4, Q11A, Q11B, Q12A) |
| t-line-coding | 6 | Internal Dec 2023 (Q3), End-sem 2023-24 (Q1D, Q3A), End-sem 2025-26 (Q6, Q9, Q13A) |
| t-error-detection | 6 | End-sem 2023-24 (Q1G, Q5B, Q5C), End-sem 2025-26 (Q8, Q14A, Q14B) |
| t-media | 5 | End-sem 2023-24 (Q1E, Q1I, Q6A, Q6B), End-sem 2025-26 (Q15A) |
| t-modes | 4 | End-sem 2023-24 (Q1B, Q3B), End-sem 2025-26 (Q5, Q10) |
| t-mux | 3 | End-sem 2023-24 (Q1F, Q4A), End-sem 2025-26 (Q7) |
| t-pcm | 3 | End-sem 2023-24 (Q1H, Q4C), CT-1 Aug 2025 (Q2) |
| t-bandwidth-bitrate | 2 | End-sem 2023-24 (Q1J), End-sem 2025-26 (Q2) |
| t-impairments | 2 | End-sem 2023-24 (Q6C), End-sem 2025-26 (Q3) |
| t-baseband | 2 | CT-1 Aug 2025 (Q1), End-sem 2025-26 (Q12B) |
| t-signals | 2 | End-sem 2025-26 (Q1, Q13B) |
| t-dc-basics | 2 | End-sem 2023-24 (Q1A, Q2A) |
| t-topology | 2 | Internal Nov 2023 (Q2), End-sem 2023-24 (Q4B) |
| t-error-correction | 2 | CT-2 Oct 2025 (Q1), End-sem 2025-26 (Q15B) |
| t-switching | 1 | End-sem 2023-24 (Q5A) |

Topics never asked yet (from the modules): t-telephone, t-isdn, t-rj45-nic, t-cables.
