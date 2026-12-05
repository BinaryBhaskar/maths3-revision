# Cards
- Analog vs digital signal in one line? :: Analog is continuous (any value in a range, e.g. voice); digital is discrete (0/1 steps, e.g. computer data).
- What does a frequency-domain plot show? :: Amplitude vs **frequency**: which frequencies are present. A single sine wave = one spike.
- Periodic vs non-periodic composite signal spectrum? :: Periodic → **discrete** frequencies; non-periodic → **continuous** range.
- Formula for bandwidth of a signal? :: $B = f_{high} - f_{low}$ (Hz).
- Bandwidth vs throughput vs latency? :: Bandwidth = capacity; throughput = data actually delivered (≤ bandwidth); latency = delay.
- Bit rate formula? :: $BR = D/T$ (bits ÷ seconds), in bps.
- CBR vs VBR? :: CBR = constant bits per second all through; VBR = more bits for complex parts, fewer for simple parts.
- Bit length of a number $N$? :: $\lfloor \log_2 N \rfloor + 1$ (13 → 4 bits).
- Range of an $n$-bit signed number? :: $-2^{n-1}$ to $2^{n-1}-1$ (8-bit: −128 to 127).
- Baseband vs broadband: multiplexing and cable impedance? :: Baseband: TDM, 50 Ω. Broadband: FDM, 75 Ω.
- Why does Manchester need double bandwidth? :: Mid-bit transition in every bit → up to 2 level changes per bit: $B \approx N$ instead of $N/2$.
- Three transmission impairments? :: **Attenuation** (loss of energy), **distortion** (change of shape), **noise** (unwanted signal added).
- Intrinsic vs extrinsic attenuation in fibre? :: Intrinsic: absorption, Rayleigh scattering. Extrinsic: macro/micro-bending, splice and connector (coupling) loss.
- Five types of distortion? :: Amplitude, frequency, phase (delay), harmonic, intermodulation.
- Internal noise types? :: Thermal (Johnson), shot, transit-time, flicker (miscellaneous).
- External noise types? :: Atmospheric, extra-terrestrial (solar, cosmic), industrial/man-made.
- Nyquist bit-rate formula? :: $2B\log_2 L$ (noiseless channel).
- Shannon capacity formula? :: $C = B\log_2(1 + \text{SNR})$; SNR = $10^{dB/10}$.
- Five components of data communication? :: Message, sender, receiver, transmission medium, protocol.
- Three serial transmission types? :: Asynchronous (start/stop bits), synchronous (shared clock, blocks), isochronous (fixed guaranteed rate).
- What is skew? :: In parallel transmission, bits on different wires arrive at slightly different times.
- Properties of a good line code? :: Low bandwidth, power-efficient, low error probability, error detection, no DC (good PSD), timing content, transparency.
- Teacher's polar NRZ convention? :: 1 = +V, 0 = −V for the whole bit.
- Bipolar (AMI) rule? :: 0 = 0 V; each 1 alternates +V and −V. No DC, detects single errors.
- Three parts of the telephone network? :: Local loops (twisted pair, 4 kHz), trunks (multiplexed), switching offices (end, tandem, regional).
- Links in a full mesh of $N$ nodes? :: $N(N-1)/2$ links; each node needs $N-1$ ports.
- Synchronous vs statistical TDM? :: Synchronous: fixed slot per input (empty slots wasted). Statistical: slots only for inputs with data, plus an address.
- DWDM vs CWDM channels? :: DWDM ≈ 80 channels close together; CWDM ≈ 18 channels 20 nm apart.
- PCM blocks in order? :: LPF → sampler → quantizer → encoder → (regenerative repeaters) → decoder → reconstruction filter.
- PCM bit rate? :: $f_s \times n$; 4 kHz voice: 8000 × 8 = 64 kbps.
- Three types of switching? :: Message (store-and-forward), circuit (dedicated path), packet (packets, different paths, reassembled).
- What does a switch do when a MAC is not in its table? :: **Floods** the frame to all ports except the incoming one, and learns the source MAC.
- Single-bit vs burst error? :: Single: 1 bit changes. Burst: 2 or more bits change.
- Weakness of VRC (parity)? :: Cannot detect an **even** number of changed bits.
- CRC: how many zeros appended? :: Key length − 1 (key 1101 → 3 zeros).
- CRC of 100100 with key 1101? :: Remainder **001**; send 100100001.
- Hamming: where are parity bits? :: Positions that are powers of 2: 1, 2, 4, 8…
- Hamming corrects / detects? :: Corrects 1-bit errors, detects 2-bit errors.
- Reed–Solomon rule? :: 2t parity symbols correct up to t symbol errors; good for bursts (CD, DVD, QR code).
- Go-Back-N on a lost frame? :: Resend that frame and **all frames after it**; receiver accepts in order only (cumulative ACK).
- ISDN BRI? :: 2B + D = 64+64+16 = 144 kbps (+48 overhead = 192 kbps).
- ISDN PRI? :: 23B + D = 1.536 Mbps (+8 kbps = 1.544 Mbps); 30B in Europe/India.
- Three ISDN services? :: Bearer (layers 1–3), teleservices (layers 4–7), supplementary (call waiting, reverse charging).
- Frequency ranges: radio, microwave, infrared? :: Radio 3 kHz–300 GHz; microwave 1–300 GHz; infrared 300 GHz–400 THz.
- What does the RG number describe? :: Coaxial cable grading (Radio Government).
- RJ45 is what type of connector? :: 8P8C (8 positions, 8 contacts), 8 wires, used with UTP/STP in star LANs.
- T568A vs T568B? :: A: green pair before orange. B: orange before green.
- NIC MAC address size? :: 48 bits (6 bytes): vendor half + device half.
- CAT 6A vs CAT 7? :: 6A: 10 Gbps up to 100 m, 500 MHz. CAT 7: 10 Gbps, 600 MHz, each pair shielded + overall shield.
- What is a cross connect? :: A physical hard-wired cable linking two termination points in a data centre; low latency, reliable, secure.

# Cheat
### 1. Formulas
- **Bandwidth:** $B = f_{high} - f_{low}$
- **Bit rate:** $BR = D/T$ · **Bit length:** $\lfloor \log_2 N\rfloor + 1$ · **Range ($n$ bits):** unsigned $0 \dots 2^n - 1$, signed $-2^{n-1} \dots 2^{n-1}-1$
- **Attenuation:** $\text{dB} = 10\log_{10}(P_2/P_1)$
- **Nyquist (noiseless):** $2B\log_2 L$ · **Shannon (noisy):** $B\log_2(1+\text{SNR})$, $\text{SNR} = 10^{\text{dB}/10}$
- **Sampling:** $f_s \ge 2W$ · **PCM rate:** $f_s \times n$, $n = \log_2 L$
- **Mesh:** $N(N-1)/2$ links · **CRC bits:** key length − 1 · **Hamming:** $2^r \ge m + r + 1$

### 2. Line coding (teacher's conventions)
| Scheme | 1 | 0 | Bandwidth |
|---|---|---|---|
| Unipolar NRZ | +V whole bit | 0 | $N/2$ |
| Unipolar RZ | +V half bit, then 0 | 0 | $N$ |
| Polar NRZ | +V | −V | $N/2$ |
| Polar RZ | +V half, then 0 | −V half, then 0 | $N$ |
| Bipolar (AMI) | alternate ±V | 0 | $< N/2$ |
| NRZ-I | change level | no change | $N/2$ |
| Manchester | high→low mid-bit | low→high mid-bit | $N$ |

### 3. Numbers to remember
- Local loop ≈ 4 kHz · voice PCM = 64 kbps
- BRI 2B+D = 144 / 192 kbps · PRI 23B+D = 1.536 / 1.544 Mbps
- DWDM ≈ 80 ch · CWDM ≈ 18 ch, 20 nm
- Radio 3 kHz–300 GHz · microwave 1–300 GHz · IR 300 GHz–400 THz
- CAT5 100 Mbps · 5e 1 Gbps/100 MHz · 6 1 Gbps (~50 m)/250 MHz · 6A 10 Gbps/100 m/500 MHz · 7 10 Gbps/600 MHz
- MAC = 48 bits · RJ45 = 8P8C

### 4. Error control
- **Even parity:** add 1 if the count of 1s is odd (1100111 → 11001111).
- **LRC:** column parity row over the block (4×8 data → 8 parity bits).
- **CRC:** append zeros, XOR-divide, remainder is the CRC; receiver remainder 0 = OK.
- **Hamming(7,4):** P1 → 1,3,5,7; P2 → 2,3,6,7; P4 → 4,5,6,7; syndrome = error position.
- **ARQ:** Stop-and-Wait (one frame, ACK, timeout). Go-Back-N (window, cumulative ACK, resend from the lost frame).

# Quiz
## A signal from 52 kHz to 57 kHz has a bandwidth of:
- [ ] 52 kHz
- [x] 5 kHz
- [ ] 109 kHz
- [ ] 57 kHz
> $B = f_{high} - f_{low} = 57 - 52 = 5$ kHz.

## In the frequency domain, a pure sine wave appears as:
- [ ] A square wave
- [x] A single spike
- [ ] A continuous band
- [ ] A flat line
> One sine wave has one frequency, so one spike at that frequency.

## How many bits are needed to represent 13?
- [ ] 3
- [x] 4
- [ ] 5
- [ ] 13
> $\lfloor\log_2 13\rfloor + 1 = 3 + 1 = 4$ (1101).

## Which uses FDM and 75 Ω cable?
- [ ] Baseband
- [x] Broadband
- [ ] Both
- [ ] Neither
> Broadband divides the cable into frequency channels (FDM) on 75 Ω cable; baseband uses TDM on 50 Ω.

## Change in the shape of a signal is called:
- [ ] Attenuation
- [x] Distortion
- [ ] Noise
- [ ] Throughput
> Attenuation is loss of strength; noise is an unwanted added signal.

## Thermal noise is an example of:
- [x] Internal noise
- [ ] Atmospheric noise
- [ ] Extra-terrestrial noise
- [ ] Industrial noise
> Thermal (Johnson) noise comes from random electron motion inside components.

## Nyquist bit rate for B = 3 kHz, L = 2:
- [ ] 3 kbps
- [x] 6 kbps
- [ ] 12 kbps
- [ ] 30 kbps
> $2 \times 3000 \times \log_2 2 = 6000$ bps.

## Shannon capacity for B = 4 kHz and SNR = 15:
- [ ] 8 kbps
- [x] 16 kbps
- [ ] 60 kbps
- [ ] 4 kbps
> $4000 \log_2 16 = 4000 \times 4 = 16$ kbps.

## Rules that govern data communication are called:
- [ ] Media
- [x] Protocols
- [ ] Messages
- [ ] Topologies
> Protocol is the fifth component: the agreed set of rules.

## A walkie-talkie works in:
- [ ] Simplex
- [x] Half-duplex
- [ ] Full-duplex
- [ ] Isochronous
> Both directions, but only one at a time.

## Start and stop bits are used in:
- [x] Asynchronous transmission
- [ ] Synchronous transmission
- [ ] Parallel transmission
- [ ] Isochronous transmission
> Each byte is framed with a start bit (0) and stop bit(s) (1).

## Which line code has no DC component and detects single errors?
- [ ] Unipolar NRZ
- [ ] Polar NRZ
- [x] Bipolar (AMI)
- [ ] Unipolar RZ
> 1s alternate +V/−V, so they cancel; two same-polarity 1s in a row signal an error.

## RZ coding needs how much bandwidth compared with NRZ?
- [ ] Half
- [ ] Same
- [x] Double
- [ ] Four times
> The pulse returns to zero mid-bit, so the signal changes twice as fast.

## The local loop in the telephone network uses:
- [x] Twisted pair
- [ ] Optical fibre
- [ ] Satellite
- [ ] Microwave
> Trunks use fibre/satellite; the local loop is twisted pair with about 4 kHz bandwidth.

## A full mesh of 6 devices needs how many links?
- [ ] 6
- [ ] 12
- [x] 15
- [ ] 30
> $6 \times 5 / 2 = 15$.

## Which multiplexing transmits analog signals?
- [x] FDM
- [ ] Synchronous TDM
- [ ] Statistical TDM
- [ ] None
> FDM puts each signal on its own carrier frequency.

## In PCM, the block that rounds samples to fixed levels is the:
- [ ] Sampler
- [x] Quantizer
- [ ] Encoder
- [ ] Decoder
> Quantization rounds each sample to the nearest of L levels.

## Store-and-forward of the whole message is:
- [x] Message switching
- [ ] Circuit switching
- [ ] Packet switching
- [ ] Cross connect
> The entire message is stored at each node, like a post office.

## Data 1100111 with even parity is sent as:
- [ ] 11001110
- [x] 11001111
- [ ] 01100111
- [ ] 1100111
> Five 1s → add 1 to make six.

## CRC of 100100 with key 1101 is:
- [ ] 000
- [x] 001
- [ ] 011
- [ ] 101
> Append 3 zeros, divide by 1101 using XOR: remainder 001 → send 100100001.

## Hamming code can:
- [ ] Correct 2-bit errors
- [x] Correct 1-bit and detect 2-bit errors
- [ ] Only detect errors
- [ ] Correct burst errors of any length
> Parity bits at powers of 2; the syndrome gives the position of a single wrong bit.

## In Go-Back-N, if frame 2 of 0–5 is lost, the sender resends:
- [ ] Only frame 2
- [x] Frames 2 to 5
- [ ] Frames 0 to 5
- [ ] Nothing
> Receiver discards out-of-order frames, so everything from the lost one is resent.

## Total bit rate of ISDN BRI including overhead:
- [ ] 144 kbps
- [x] 192 kbps
- [ ] 64 kbps
- [ ] 1.544 Mbps
> 2×64 + 16 = 144 kbps user data + 48 kbps overhead.

## Which medium cannot pass through walls?
- [ ] Radio waves
- [ ] Microwaves
- [x] Infrared
- [ ] Shortwave
> Infrared is short-range and blocked by walls, so it is used for TV remotes.

## RJ45 has how many contacts?
- [ ] 4
- [ ] 6
- [x] 8
- [ ] 10
> 8P8C: 8 positions, 8 contacts.

## Which cable has each pair individually shielded plus an overall shield?
- [ ] CAT 5e
- [ ] CAT 6
- [ ] CAT 6A
- [x] CAT 7
> CAT 7 (600 MHz) gives the best EMC protection.

# Diffs
## Analog vs Digital Signal
| Point | Analog | Digital |
|---|---|---|
| Values | Continuous | Discrete (0/1) |
| Shape | Sine wave | Square wave |
| Noise | Degrades directly | High immunity, regenerable |
| Bandwidth | Less | More |
| Example | Voice | Computer data |

## Baseband vs Broadband
| Point | Baseband | Broadband |
|---|---|---|
| Signal | Digital, unmodulated | Analog, modulated |
| Channels | One | Many (FDM) |
| Direction | Bidirectional | Unidirectional |
| Distance | Short | Long |
| Boosting | Repeaters | Amplifiers |
| Cable | 50 Ω | 75 Ω |
| Example | Ethernet | Cable TV |

## Distortion vs Noise
| Point | Distortion | Noise |
|---|---|---|
| What | Change of signal shape | Unwanted signal added |
| Cause | Medium/system (unequal delay, non-linearity) | External or internal random sources |
| Nature | Predictable, can be equalised | Random, can only be reduced |
| Without signal | Absent | Still present |

## Nyquist vs Shannon
| Point | Nyquist | Shannon |
|---|---|---|
| Channel | Noiseless | Noisy |
| Formula | $2B\log_2 L$ | $B\log_2(1+\text{SNR})$ |
| Depends on | Levels $L$ | SNR |
| Gives | Rate for a scheme | Absolute upper limit |

## Simplex vs Half-duplex vs Full-duplex
| Point | Simplex | Half-duplex | Full-duplex |
|---|---|---|---|
| Direction | One way | Both, one at a time | Both at once |
| Performance | Lowest | Medium | Best |
| Example | TV, keyboard | Walkie-talkie | Telephone |

## Parallel vs Serial Transmission
| Point | Parallel | Serial |
|---|---|---|
| Bits | Many at once | One after another |
| Wires | Many | One |
| Speed | Fast (short range) | Slower per tick, long range |
| Problem | Skew, crosstalk | Needs conversion (UART/USART) |
| Use | Internal buses | USB, network links |

## Synchronous vs Asynchronous
| Point | Synchronous | Asynchronous |
|---|---|---|
| Unit | Blocks/frames | One byte |
| Start/stop bits | No | Yes |
| Gaps | None | Variable |
| Clock | Shared | Not shared |
| Speed/overhead | Fast, low overhead | Slow, high overhead |
| Example | Video calls | Keyboard |

## Unipolar vs Polar vs Bipolar
| Point | Unipolar | Polar | Bipolar |
|---|---|---|---|
| Levels | +V, 0 | +V, −V | +V, 0, −V |
| 1 | +V | +V | Alternating ±V |
| 0 | 0 | −V | 0 |
| DC component | Yes | Less | None |
| Error detection | No | No | Single error |

## NRZ vs RZ
| Point | NRZ | RZ |
|---|---|---|
| Pulse width | Whole bit | Half bit, then 0 |
| Bandwidth | $N/2$ | $N$ (double) |
| Timing | Poor on long runs | Better transitions |

## Synchronous TDM vs Statistical TDM
| Point | Synchronous | Statistical |
|---|---|---|
| Slots | Fixed per input | Only for active inputs |
| Empty slots | Yes | Few |
| Address | Not needed | Needed |
| Efficiency | Lower | Higher |

## FDM vs TDM vs WDM
| Point | FDM | TDM | WDM |
|---|---|---|---|
| Shares | Frequency | Time | Wavelength (light) |
| Signal | Analog | Digital | Optical |
| Separator | Guard bands | Sync bits/slots | Prism/grating |
| Example | Radio, cable TV | Telephone trunks | Fibre backbones |

## DWDM vs CWDM
| Point | DWDM | CWDM |
|---|---|---|
| Channels | ≈ 80 | ≈ 18 |
| Spacing | Very close (≤ 0.8 nm) | 20 nm |
| Cost | High | Low |
| Distance | Long-haul | Shorter |

## Message vs Circuit vs Packet Switching
| Point | Message | Circuit | Packet |
|---|---|---|---|
| Path | None, hop by hop | Dedicated, set up first | None, per packet |
| Unit | Whole message | Continuous stream | Packets |
| Storage | Whole message | None | Briefly |
| Efficiency | Medium | Low | High |
| Example | Telegram | Telephone | Internet |

## Single-bit vs Burst Error
| Point | Single-bit | Burst |
|---|---|---|
| Bits changed | One | Two or more |
| Example | 0111 → 0011 | 110001 → 101101 |
| Handled by | Parity, Hamming | CRC, Reed–Solomon, retransmission |

## VRC vs LRC vs CRC
| Point | VRC | LRC | CRC |
|---|---|---|---|
| Idea | One parity bit per unit | Column parity row over a block | Modulo-2 division by a key |
| Redundancy | 1 bit | 1 row | Key length − 1 bits |
| Detects | Odd-count errors | Most bursts | Almost all bursts |
| Misses | Even-count errors | Same positions in two rows | Very rare patterns |

## FEC vs Backward Error Correction (ARQ)
| Point | FEC | ARQ |
|---|---|---|
| Who fixes | Receiver itself | Sender resends |
| Feedback channel | Not needed | Needed |
| Redundancy | More | Less |
| Delay | Low | Higher on errors |
| Use | Satellite, streaming, storage | Wired networks |

## Hamming vs Reed–Solomon
| Point | Hamming | Reed–Solomon |
|---|---|---|
| Works on | Bits | Symbols |
| Corrects | 1 bit | t symbols (2t parity) |
| Burst errors | Poor | Excellent |
| Use | Memory | CD, DVD, QR code, satellite |

## Stop-and-Wait vs Go-Back-N
| Point | Stop-and-Wait | Go-Back-N |
|---|---|---|
| Frames in flight | One | Window of many |
| ACK | Per frame | Cumulative |
| On error | Resend that frame | Resend from it onwards |
| Efficiency | Low | Higher |

## ISDN BRI vs PRI
| Point | BRI | PRI |
|---|---|---|
| Channels | 2B + D | 23B + D |
| D channel | 16 kbps | 64 kbps |
| User rate | 144 kbps | 1.536 Mbps |
| Total | 192 kbps | 1.544 Mbps |
| Users | Homes | Businesses |

## Guided vs Unguided Media
| Point | Guided | Unguided |
|---|---|---|
| Path | Cable | Air/space |
| Security | Higher | Lower |
| Examples | Twisted pair, coax, fibre | Radio, microwave, infrared |
| Long distance | Costly to lay | Easy |

## UTP vs STP
| Point | UTP | STP |
|---|---|---|
| Shield | None | Foil/braid |
| Noise | More affected | Less |
| Cost | Cheap | Costly |
| Install | Easy | Harder |

## Radio vs Microwave vs Infrared
| Point | Radio | Microwave | Infrared |
|---|---|---|---|
| Range | 3 kHz–300 GHz | 1–300 GHz | 300 GHz–400 THz |
| Line of sight | No | Yes | Yes, short range |
| Through walls | Yes | Limited | No |
| Use | AM/FM, TV | Satellite, mobile links | Remotes |

## T568A vs T568B
| Point | T568A | T568B |
|---|---|---|
| Order | Green pair before orange | Orange pair before green |
| Note | Backward-compatible | Slightly better noise resistance |

## CAT 5e vs CAT 6 vs CAT 6A vs CAT 7
| Point | CAT 5e | CAT 6 | CAT 6A | CAT 7 |
|---|---|---|---|---|
| Speed | 1 Gbps | 1 Gbps (~50 m) | 10 Gbps (100 m) | 10 Gbps |
| Frequency | 100 MHz | 250 MHz | 500 MHz | 600 MHz |
| Shielding | Usually none | Optional | Shielded pairs | Each pair + overall |
