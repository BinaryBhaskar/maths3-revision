# Cards
- Which two logic gates are called universal gates? :: **NAND** (IC 7400) and **NOR** (IC 7402) — any Boolean function can be built using only NAND or only NOR.
- How many NAND gates and NOR gates are needed for a 2-input XOR gate? :: **4 NAND** gates or **5 NOR** gates.
- State De Morgan's two laws. :: $(A+B)' = A'B'$ and $(AB)' = A' + B'$ ("break the line, change the sign").
- State the Absorption and Consensus theorems. :: Absorption: $A + AB = A$ and $A(A+B) = A$; Consensus: $AB + A'C + BC = AB + A'C$.
- What is the difference between a minterm and a maxterm? :: A **minterm** ($m_i$) is a product term (`1` = uncomplemented); a **maxterm** ($M_i$) is a sum term (`0` = uncomplemented).
- What is the range of $n$-bit signed numbers in 2's complement? :: $-2^{n-1}$ to $+(2^{n-1}-1)$, with a unique representation for zero.
- How do you convert Octal directly to Hexadecimal? :: Expand each octal digit to **3 binary bits**, then re-group into **4-bit chunks** from the binary point.
- Why is Excess-3 called a self-complementing code? :: Taking the bitwise 1's complement of an Excess-3 digit gives its **9's complement** directly.
- Why is Gray code used in K-maps and shaft encoders? :: Adjacent codes differ in **exactly 1 bit** (unit-distance), avoiding multi-bit transition glitches.
- What is the condition for parity bit count $r$ in Hamming code for $m$ data bits? :: $2^r \ge m + r + 1$; parity bits sit at bit positions $1, 2, 4, 8, \dots$ (powers of 2).
- How many packed BCD digits fit in an 8-bit memory location? :: **2** BCD digits (4 bits per digit).
- Which logic family is the fastest, and which consumes the least static power? :: **ECL** is fastest ($\sim 1\text{ ns}$, non-saturated); **CMOS** has the lowest static power dissipation.
- What is the Figure of Merit of a digital IC? :: Speed–power product: $\text{FOM} = P_D \times t_{pd}$ (measured in picojoules, pJ; lower is better).
- Why is a pull-up resistor used when interfacing TTL to CMOS? :: TTL $V_{OH(\min)} = 2.4\text{ V}$ is below CMOS $V_{IH(\min)} = 3.5\text{ V}$ at $5\text{ V}$ supply.
- What are the three output states of Tri-state logic? :: Logic `0`, Logic `1`, and **High-Impedance (Hi-Z)** controlled by an Enable line.
- In a 4-variable K-map, how many variables remain in a Pair, Quad, and Octet? :: Pair (2 cells): **3** vars; Quad (4 cells): **2** vars; Octet (8 cells): **1** var.
- How should Don't-Care (`X`) cells be used in a K-map? :: Include `X` as `1` only if it enlarges a group covering actual `1`s; otherwise treat `X` as `0`.
- When is the Quine-McCluskey (QM) method preferred over K-maps? :: For **$n \ge 5$ variables**, where visual K-maps become error-prone and an algorithmic tabulation is needed.
- Write the Sum and Carry equations for a Half Adder and Full Adder. :: HA: $S=A\oplus B$, $C=AB$; FA: $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$.
- How many Half Adders and OR gates build one Full Adder? :: **2 Half Adders + 1 OR gate**.
- How many Full Adders are needed to add two $M$-bit binary numbers? :: **$M$** Full Adders.
- What is the Carry Generate ($G_i$) and Carry Propagate ($P_i$) in a Carry Look-Ahead Adder? :: $G_i = A_i B_i$, $P_i = A_i \oplus B_i$, and $C_{i+1} = G_i + P_i C_i$.
- When does a BCD adder add the correction `0110` ($6$)? :: When the binary sum $> 9$ ($S_8 S_4 + S_8 S_2 = 1$) or output carry $C_{out} = 1$.
- How many $16 \times 1$ MUXes are needed to build a $32 \times 1$ MUX? :: **Two** $16 \times 1$ MUXes (with the 5th select bit driving Enable pins + OR gate, or a 2:1 MUX).
- What is the key difference between a normal Encoder and a Priority Encoder? :: A Priority Encoder resolves simultaneous active inputs by outputting the code of the **highest-priority** input.
- What gate checks equality ($A_i = B_i$) inside a Magnitude Comparator? :: **XNOR** gate: $x_i = A_i B_i + A_i' B_i'$.
- What distinguishes a Latch from a Flip-Flop? :: A latch is **level-triggered** (transparent while enabled); a flip-flop is **edge-triggered** (changes state only on a clock edge).
- Which gates convert a NOR-based SR latch into a clocked SR flip-flop? :: **Two 2-input AND gates** gating $S$ and $R$ with `CLK`.
- What is the race-around condition in a JK flip-flop, and how is it fixed? :: When $J=K=1$ and clock pulse width $> t_{pd}$, $Q$ toggles repeatedly; fixed by **Master-Slave** or **edge triggering**.
- Write the characteristic equations of SR, JK, D, and T flip-flops. :: SR: $S+R'Q_n$; JK: $JQ_n'+K'Q_n$; D: $D$; T: $T\oplus Q_n$.
- Write the JK excitation table ($Q_n \to Q_{n+1} \implies J, K$). :: $0\to 0: 0,X$; $0\to 1: 1,X$; $1\to 0: X,1$; $1\to 1: X,0$.
- Which shift register converts serial data to parallel, and which converts parallel to serial? :: **SIPO** = Serial-to-Parallel; **PISO** = Parallel-to-Serial.
- How many clock pulses are needed to serially transfer an $n$-bit word between two registers? :: **$n$ clock pulses** over 1 data line.
- Compare the MOD number of an $n$-bit Binary, Ring, and Johnson counter. :: Binary: $2^n$ states; Ring: $n$ states; Johnson (twisted ring): $2n$ states.
- Why is a Synchronous counter faster than a Ripple counter? :: All flip-flops share a **common clock**, avoiding cumulative $n \cdot t_{pd}$ ripple delay.
- Write the output voltage formula for an $n$-bit DAC. :: $V_{out} = V_{FS} \sum_{i=0}^{n-1} b_i 2^{i-n}$ (step size $= V_{ref}/2^n$).
- Why is an R-2R Ladder DAC preferred over a Binary Weighted Resistor DAC? :: R-2R needs **only two resistor values** ($R$ and $2R$) instead of $2^{n-1}:1$ precision ratios.
- What is the purpose of a Sample-and-Hold circuit before an ADC? :: Keeps $V_{in}$ **constant** on a holding capacitor $C_H$ during the ADC conversion window.
- State the Nyquist sampling theorem. :: Sampling frequency $f_s \ge 2 f_{\max}$ to reconstruct a bandlimited signal without aliasing.
- How many comparators does an $n$-bit Flash ADC require (e.g. $n=8$)? :: **$2^n - 1$** comparators (for 8-bit: $2^8 - 1 = 255$).
- How many clock cycles does an $n$-bit SAR ADC take to convert any voltage? :: Fixed **$n$ clock cycles** (binary search from MSB to LSB).
- Why is a Dual-Slope ADC used in digital multimeters? :: Output depends only on $T_2/T_1 = V_{in}/V_{ref}$, making it independent of $R, C$ drift and immune to 50/60 Hz noise.
- As access time decreases in the memory hierarchy, what happens to cost and capacity? :: **Cost per bit increases** and **capacity decreases**.
- Contrast SRAM and DRAM cells. :: **SRAM** uses 6-transistor flip-flops (fast, no refresh, cache); **DRAM** uses 1T+1C (dense, needs refresh, main RAM).
- What is Content Addressable Memory (CAM)? :: Associative memory searched in parallel by **data content** rather than address (used in TLBs/caches).
- Compare the programmable arrays of PROM, PAL, and PLA. :: **PROM**: Fixed AND, Prog OR; **PAL**: Prog AND, Fixed OR; **PLA**: Both AND & OR programmable.
- Contrast CPLD and FPGA architecture. :: **CPLD**: Non-volatile PAL macrocells + central PIA; **FPGA**: Volatile SRAM LUT-based CLBs + programmable routing.

# Cheat
## 1. Unit 1 — Gates, Boolean, Conversions & Families
- **Universal Gates:** NAND = $(AB)'$ (XOR needs 4); NOR = $(A+B)'$ (XOR needs 5).
- **Laws:** $A+AB=A$; $A+A'B=A+B$; $(A+B)'=A'B'$; $(AB)'=A'+B'$; $AB+A'C+BC=AB+A'C$.
- **Radix Rules:** Dec $\to$ Base $r$: divide int by $r$ (read up), multiply frac by $r$ (read down). Octal $\leftrightarrow$ Hex via 3-bit / 4-bit binary.
- **2's Comp Range ($n$ bits):** $-2^{n-1}$ to $+(2^{n-1}-1)$. Subtract $A-B$: add $A + (\text{2's comp of }B)$; discard carry `1`.
- **Codes:** BCD = 4 bits/digit (`1010–1111` invalid); Excess-3 = BCD $+ 3$ (self-complementing); Gray: $G_n=B_n, G_i=B_{i+1}\oplus B_i$; Hamming: $2^r \ge m+r+1$.
- **Families:** Fastest = **ECL**; Least power = **CMOS**; TTL$\to$CMOS needs pull-up resistor; Tri-state outputs = `0, 1, Hi-Z`.

## 2. Unit 2 — K-Map, QM & Combinational Circuits
- **K-Map Gray order:** `00, 01, 11, 10`. 4-var: Pair = 3 vars, Quad = 2 vars, Octet = 1 var. `X` = treat as `1` only to enlarge groups.
- **Adders:** HA ($S=A\oplus B, C=AB$); FA ($S=A\oplus B\oplus C_{in}, C_{out}=AB+C_{in}(A\oplus B)$). CLA: $G_i=A_iB_i, P_i=A_i\oplus B_i, C_{i+1}=G_i+P_iC_i$.
- **BCD Adder correction:** Add `0110` if $K = C_{out} + S_8 S_4 + S_8 S_2 = 1$.
- **MSI:** $2^n:1$ MUX selects 1 of $2^n$; $n:2^n$ Decoder activates 1 minterm ($D_i=m_i$); 4-bit Comparator equality $x_i = (A_i\oplus B_i)'$.

## 3. Unit 3 — Flip-Flops, Registers & Counters
- **Excitation Table ($Q_n \to Q_{n+1}$):**
  - `0->0`: $SR=0X, JK=0X, D=0, T=0$
  - `0->1`: $SR=10, JK=1X, D=1, T=1$
  - `1->0`: $SR=01, JK=X1, D=0, T=1$
  - `1->1`: $SR=X0, JK=X0, D=1, T=0$
- **Trap:** $J=K=1$ with wide level clock causes **race-around** $\to$ fix with **Master-Slave** or **edge triggering**.
- **Counters:** Ripple = sequential clocks (delay $n\cdot t_{pd}$); Sync = common clock ($T_0=1, T_1=Q_0, T_2=Q_1Q_0$); Ring = MOD-$n$; Johnson = MOD-$2n$.

## 4. Unit 4 & 5 — DAC, ADC, Memories & PLDs
- **DAC:** Weighted uses $R, 2R, \dots, 2^{n-1}R$; R-2R uses only $R, 2R$. Resolution $= V_{ref}/2^n$.
- **ADC:** Flash ($2^n-1$ comparators, 1 cycle); SAR ($n$ cycles, binary search); Counter (up to $2^n$ cycles); Dual-Slope ($T_2 = T_1 V_{in}/V_{ref}$, noise-immune).
- **Memory Expansion:** $2^{k+p}\times m$ from $2^k\times m$ needs $2^p$ chips + $p:2^p$ decoder on `CS`.
- **PLDs:** PROM (Fixed AND, Prog OR); PAL (Prog AND, Fixed OR); PLA (Both Prog); CPLD (PAL blocks, non-volatile); FPGA (LUT CLBs, SRAM).

# Quiz
## Which of the following is a self-complementing code?
- [ ] Gray Code
- [x] Excess-3 Code
- [ ] 8421 BCD Code
- [ ] Hamming Code
> Excess-3 is unweighted and self-complementing: its 1's complement equals the 9's complement of the decimal digit.

## What is the decimal equivalent of hexadecimal `(FF)16`?
- [ ] 256
- [x] 255
- [ ] 127
- [ ] 254
> $15 \times 16 + 15 = 240 + 15 = 255$.

## What is the 2's complement of `10101011`?
- [x] `01010101`
- [ ] `01010100`
- [ ] `10101100`
- [ ] `00111100`
> Flip all bits to get `01010100`, then add `1` to get `01010101`.

## Which logic family has the shortest propagation delay (fastest operation)?
- [ ] CMOS
- [ ] TTL
- [x] ECL
- [ ] DTL
> ECL operates transistors in the non-saturated active region, giving ~1 ns propagation delay.

## Which logic family has the lowest static power dissipation?
- [ ] ECL
- [ ] Schottky TTL
- [x] CMOS
- [ ] DCTL
> CMOS draws negligible static current because one transistor of each complementary pair is always off.

## How many entries are in the truth table of a 4-input NAND gate?
- [ ] 8
- [x] 16
- [ ] 32
- [ ] 4
> An $n$-input logic gate has $2^n = 2^4 = 16$ truth table rows.

## Evaluate the Boolean expression $(A + B)(A' \cdot B')$.
- [ ] 1
- [x] 0
- [ ] $AB$
- [ ] $A+B$
> By De Morgan's law $A'B' = (A+B)'$, and $X \cdot X' = 0$.

## In a 4-variable K-map, an octet (8 adjacent 1s) reduces to a term of how many variables?
- [x] 1 variable
- [ ] 2 variables
- [ ] 3 variables
- [ ] 4 variables
> Grouping $2^3 = 8$ cells eliminates 3 variables out of 4, leaving 1 variable.

## Which expression is represented by $Y = \prod M(0, 2, 4, 5)$?
- [ ] Canonical SOP
- [x] Canonical POS
- [ ] Hybrid form
- [ ] Minterm expansion
> $\prod M$ denotes the Product of Maxterms, which is Canonical POS.

## What is the minimum number of 2-input NAND gates needed to build a 2-input XOR gate?
- [ ] 2
- [ ] 3
- [x] 4
- [ ] 5
> $A \oplus B = (A(AB)')' \cdot (B(AB)')'$ uses exactly 4 NAND gates (NOR requires 5).

## How many Full Adders are required to construct an $M$-bit binary parallel adder?
- [ ] $M - 1$
- [x] $M$
- [ ] $M + 1$
- [ ] $2M$
> One Full Adder is needed per bit position, totaling $M$ full adders.

## In a Carry Look-Ahead Adder, the Carry Propagate function $P_i$ is:
- [ ] $A_i B_i$
- [x] $A_i \oplus B_i$
- [ ] $A_i + B_i$
- [ ] $(A_i \oplus B_i)'$
> Carry propagates across bit $i$ when $A_i \ne B_i$, so $P_i = A_i \oplus B_i$ (and $G_i = A_i B_i$).

## How many $16 \times 1$ multiplexers are required to build a $32 \times 1$ multiplexer (using Enable pins)?
- [x] Two $16 \times 1$ muxes
- [ ] Three $8 \times 1$ muxes
- [ ] Two $8 \times 1$ muxes
- [ ] Four $16 \times 1$ muxes
> Two $16 \times 1$ muxes handle 32 inputs, with the 5th select line gating their Enable inputs and outputs ORed.

## In a 4-bit BCD Adder, binary correction `0110` is added when:
- [ ] Binary sum is less than 9
- [x] Binary sum $> 9$ or output carry $C_{out} = 1$
- [ ] Any input bit is 1
- [ ] Binary sum is odd
> Valid BCD only goes from `0000` to `1001` (9); sums 10–19 require adding 6 (`0110`) to skip invalid codes.

## Which gates convert a NOR-based SR latch into a clocked SR flip-flop?
- [x] Two 2-input AND gates
- [ ] Two 2-input OR gates
- [ ] Two 3-input AND gates
- [ ] Two 2-input XOR gates
> Two 2-input AND gates compute $S \cdot \text{CLK}$ and $R \cdot \text{CLK}$ before the NOR latch.

## Which input combination puts a JK flip-flop into toggle mode?
- [ ] $J=0, K=0$
- [ ] $J=0, K=1$
- [ ] $J=1, K=0$
- [x] $J=1, K=1$
> When $J=K=1$, $Q_{n+1} = Q_n'$, toggling the stored bit on each active clock trigger.

## What is the excitation input $(J, K)$ required to transition a JK flip-flop from $Q_n = 1$ to $Q_{n+1} = 0$?
- [ ] $J=0, K=X$
- [ ] $J=1, K=X$
- [x] $J=X, K=1$
- [ ] $J=X, K=0$
> A $1 \to 0$ transition occurs via Reset ($J=0, K=1$) or Toggle ($J=1, K=1$), giving $J=X, K=1$.

## How many distinct states does a 4-bit Johnson (twisted ring) counter have?
- [ ] 4
- [x] 8
- [ ] 15
- [ ] 16
> An $n$-bit Johnson counter produces $2n = 2(4) = 8$ states (whereas a Ring counter gives $n=4$).

## Which shift register configuration converts serial input data into parallel output bits?
- [ ] SISO
- [x] SIPO
- [ ] PISO
- [ ] PIPO
> Serial-In Parallel-Out (SIPO) shifts serial bits in over $n$ clocks and outputs all $n$ bits simultaneously.

## How many comparators are needed in an 8-bit Flash A/D converter?
- [ ] 8
- [ ] 64
- [x] 255
- [ ] 256
> An $n$-bit Flash ADC requires $2^n - 1$ comparators: $2^8 - 1 = 255$.

## How many clock cycles does a 10-bit SAR ADC take to complete one conversion?
- [ ] 1
- [x] 10
- [ ] 512
- [ ] 1024
> Successive approximation tests one bit per clock cycle from MSB to LSB, taking $n = 10$ cycles.

## Which ADC architecture provides the best rejection of 50/60 Hz AC mains noise?
- [ ] Flash ADC
- [ ] SAR ADC
- [x] Dual-Slope ADC
- [ ] Counter Ramp ADC
> Integrating over a full power-line period in a Dual-Slope ADC averages out periodic AC interference to zero.

## Why is an R-2R Ladder DAC preferred in monolithic ICs over a Binary Weighted DAC?
- [ ] It needs zero op-amps
- [x] It uses only two resistor values ($R$ and $2R$)
- [ ] It requires a clock signal
- [ ] It converts analog to digital
> Matched $R$ and $2R$ resistors are easy to fabricate precisely in ICs, unlike $2^{n-1}R$ spreads.

## As access time decreases in the memory hierarchy, the cost per bit:
- [x] Increases
- [ ] Decreases
- [ ] Remains constant
- [ ] Drops to zero
> Faster technologies (SRAM, registers) are more expensive per bit than DRAM and magnetic/flash disks.

## Which memory is searched in parallel by data content rather than by address?
- [ ] DRAM
- [ ] CCD
- [x] CAM
- [ ] EPROM
> Content Addressable Memory (CAM) compares an input key against all stored words simultaneously.

## In a Programmable Array Logic (PAL) device, which arrays are programmable?
- [ ] Fixed AND, Programmable OR
- [x] Programmable AND, Fixed OR
- [ ] Programmable AND, Programmable OR
- [ ] Fixed AND, Fixed OR
> PAL has a programmable AND plane feeding a fixed OR plane (whereas PLA has both programmable).

# Diffs
## Combinational vs Sequential Circuits
| Point | Combinational Circuit | Sequential Circuit |
|---|---|---|
| Output depends on | Present inputs only | Present inputs + past state (memory) |
| Memory elements | None | Latches / Flip-flops required |
| Feedback path | Absent | Present (output/state fed back) |
| Clock signal | Not required | Usually required (synchronous) |
| Examples | Adder, MUX, Decoder, Comparator | Flip-flop, Counter, Shift Register |

## Latch vs Flip-Flop
| Point | Latch | Flip-Flop |
|---|---|---|
| Triggering | Level-triggered (active HIGH or LOW) | Edge-triggered (rising or falling clock edge) |
| Clock input | Enable (`EN`) | Clock (`CLK`) with edge detector |
| Race-around risk | Transparent throughout active level | Immune to wide-pulse race-around |
| Power & Area | Fewer gates, smaller | More gates, slightly larger |
| Use case | Asynchronous buffers, Master-Slave parts | Synchronous registers, counters, FSMs |

## Ripple (Asynchronous) vs Synchronous Counter
| Point | Ripple (Asynchronous) Counter | Synchronous Counter |
|---|---|---|
| Clocking | External `CLK` only on LSB; previous $Q$ clocks next | Common `CLK` wired to all flip-flops |
| Propagation delay | Cumulative ($n \cdot t_{pd}$) | Constant ($t_{pd(FF)} + t_{gate}$) |
| Max clock speed | Lower (limited by ripple delay) | Higher |
| Decoding glitches | Possible due to staggered transitions | Glitch-free simultaneous updates |
| Hardware complexity | Minimal (no combinational next-state logic) | More gates required for $J,K$ inputs |

## Ring Counter vs Johnson Counter
| Point | Ring Counter | Johnson (Twisted Ring) Counter |
|---|---|---|
| Feedback connection | $Q_{n-1} \to D_0$ | $Q'_{n-1} \to D_0$ |
| Number of states ($n$ FFs) | $n$ (MOD-$n$) | $2n$ (MOD-$2n$) |
| Unused states ($n$ FFs) | $2^n - n$ | $2^n - 2n$ |
| Decoding logic | No gates needed (1-hot output) | Simple 2-input AND gates |

## Binary Weighted DAC vs R-2R Ladder DAC
| Point | Binary Weighted Resistor DAC | R-2R Ladder DAC |
|---|---|---|
| Resistor values | $n$ values: $R, 2R, 4R, \dots, 2^{n-1}R$ | Only 2 values: $R$ and $2R$ |
| IC fabrication | Difficult for $n > 6$ (huge ratio) | Easy and accurate up to 16+ bits |
| Input impedance | Varies per bit | Constant ($R$) at every node |
| Examples | Discrete lab circuits | DAC0808, AD7520 |

## Flash vs SAR vs Dual-Slope ADC
| Point | Flash (Parallel) ADC | SAR ADC | Dual-Slope ADC |
|---|---|---|
| Speed | Fastest ($1$ clock cycle) | Fast ($n$ clock cycles) | Slowest ($2^{n+1}$ cycles max) |
| Comparators ($n$-bit) | $2^n - 1$ | $1$ | $1$ |
| Hardware cost | Very high ($O(2^n)$) | Moderate | Low |
| Noise immunity | Low | Moderate | Highest (rejects 50/60 Hz) |
| Typical use | Video, radar, oscilloscopes | Microcontrollers (ADC0804) | Digital multimeters |

## TTL vs CMOS Logic Families
| Point | Standard TTL (74xx) | CMOS (74HC / 4000) |
|---|---|---|
| Active devices | Bipolar Junction Transistors (BJT) | Complementary MOSFETs (NMOS + PMOS) |
| Static power / gate | High ($\sim 10\text{ mW}$) | Extremely low ($\sim 0.01\text{ mW}$) |
| Propagation delay | Faster ($\sim 10\text{ ns}$) | Slower ($\sim 15\text{–}50\text{ ns}$ at 5 V) |
| Fan-out | $10$ | $> 50$ |
| Packing density | Moderate | Very high (smaller size) |

## SRAM vs DRAM
| Point | SRAM (Static RAM) | DRAM (Dynamic RAM) |
|---|---|---|
| Storage cell | 6-transistor bistable latch | 1 transistor + 1 capacitor |
| Refresh needed? | No (holds while powered) | Yes (periodic refresh every few ms) |
| Access speed | Very fast ($1\text{–}10\text{ ns}$) | Slower ($30\text{–}60\text{ ns}$) |
| Density & Cost | Lower density, higher cost/bit | High density, lower cost/bit |
| Typical application | CPU Cache (L1/L2/L3) | Main system memory (RAM) |

## PROM vs PAL vs PLA
| Point | PROM | PAL | PLA |
|---|---|---|---|
| AND Array | Fixed (Decoder) | Programmable | Programmable |
| OR Array | Programmable | Fixed | Programmable |
| Product-term sharing | No | No | Yes |
| Speed | Fast | Fast | Slower (two programmable planes) |
| Flexibility | Best for dense minterms | Best for moderate SOP logic | Highest flexibility |

## CPLD vs FPGA
| Point | CPLD | FPGA |
|---|---|---|
| Logic building block | Coarse-grained PAL macrocells | Fine-grained LUT-based CLBs + FFs |
| Interconnect | Central Programmable Interconnect Array | Distributed segmented routing channels |
| Configuration memory | Non-volatile (EEPROM/Flash) | Volatile SRAM (needs external boot PROM) |
| Gate capacity | Hundreds to ~10k gates | Tens of thousands to millions of gates |
| Timing predictability | Highly deterministic | Route-dependent |
