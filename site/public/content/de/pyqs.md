## p-25e-q1i | End-sem 2025-26 | U1 | 1 mark | topics: t-numsys | sim: numsys?n=255&from=10
### Q
The number FF in hexadecimal system is equivalent to ............ in decimal number system:
a) 256  b) 255  c) 127  d) 1024
### A
$$\text{FF}_{16} = 15 \times 16^1 + 15 \times 16^0 = 240 + 15 = \boxed{255}$$
Correct option: **b) 255**.

## p-25e-q1ii | End-sem 2025-26 | U1 | 1 mark | topics: t-gates | sim:
### Q
The output of ............ gate is only 1 when all the inputs are 1:
a) NOR  b) XOR  c) AND  d) NOT
### A
By definition of Boolean multiplication ($Y = A \cdot B$), an **AND** gate outputs `1` if and only if all inputs are `1`.
Correct option: **c) AND**.

## p-25e-q1iii | End-sem 2025-26 | U2 | 1 mark | topics: t-adders | sim:
### Q
Half adder circuit is ............:
a) Half of an AND gate  b) Only two bits are added  c) Half of a NAND gate  d) None of the above
### A
A half adder is a combinational circuit that adds **only two binary bits** ($A$ and $B$) to produce a Sum ($A \oplus B$) and a Carry ($AB$), without any carry-in input.
Correct option: **b) Only two bits are added**.

## p-25e-q1iv | End-sem 2025-26 | U5 | 1 mark | topics: t-memory | sim:
### Q
As the access time decreased, the cost of memory:
a) Remains same  b) Increases  c) Decreases  d) May increase or decrease
### A
In the memory hierarchy, faster memory technologies (smaller access time, such as registers and SRAM cache) have higher cost per bit.
Correct option: **b) Increases**.

## p-25e-q1v | End-sem 2025-26 | U1 | 1 mark | topics: t-gates | sim:
### Q
Name the Universal gates ............ and ............
### A
The two universal gates are **NAND** and **NOR** (each alone can implement NOT, AND, OR, and any Boolean function).

## p-25e-q1vi | End-sem 2025-26 | U1 | 1 mark | topics: t-boolean | sim:
### Q
In which function is each term known as minterm:
a) SOP  b) POS  c) Hybrid  d) Both SOP and POS
### A
A canonical **Sum of Products (SOP)** function expresses a Boolean function as a sum of **minterms** ($m_i$).
Correct option: **a) SOP**.

## p-25e-q1vii | End-sem 2025-26 | U1 | 1 mark | topics: t-boolean | sim:
### Q
The expression $Y = \prod M(0, 2, 4, 5)$ represents:
a) SOP  b) POS  c) Hybrid  d) Both SOP and POS
### A
$\prod M(\dots)$ denotes the Product of Maxterms, which is the canonical **POS (Product of Sums)** form.
Correct option: **b) POS**.

## p-25e-q1viii | End-sem 2025-26 | U2 | 1 mark | topics: t-kmap | sim: kmap?vars=4&m=0,1,2,3,4,5,6,7&d=
### Q
In a four variables K-map eight adjacent cells give a:
a) Two variables term  b) Single variable term  c) Three variable term  d) Four variable term
### A
An octet ($2^3 = 8$ cells) eliminates 3 variables out of 4, leaving a **single variable term**.
Correct option: **b) Single variable term**.

## p-25e-q1ix | End-sem 2025-26 | U1 | 1 mark | topics: t-families | sim:
### Q
As compare to TTL, CMOS logic has:
a) Higher speed of operation  b) Higher power dissipation  c) Smaller physical size  d) All of the above
### A
CMOS uses tiny MOSFETs allowing much higher packing density (**smaller physical size**) and lower power dissipation than TTL (standard TTL is faster than basic CMOS).
Correct option: **c) Smaller physical size**.

## p-25e-q1x | End-sem 2025-26 | U2 | 1 mark | topics: t-adders | sim:
### Q
The number of inputs and outputs in a full adder are:
a) 1 and 2  b) 2 and 2  c) 3 and 3  d) 3 and 2
### A
A full adder has **3 inputs** ($A, B, C_{in}$) and **2 outputs** ($S, C_{out}$).
Correct option: **d) 3 and 2**.

## p-25e-q2i | End-sem 2025-26 | U1 | 2 marks | topics: t-boolean | sim:
### Q
Write short answer on: Boolean Postulates and theorem.
### A
- **Postulates:** Closure on $\{0,1\}$; Identity ($A+0=A$, $A\cdot 1=A$); Commutative ($A+B=B+A$, $AB=BA$); Distributive ($A(B+C)=AB+AC$, $A+BC=(A+B)(A+C)$); Complement ($A+A'=1$, $A\cdot A'=0$).
- **Key Theorems:** Idempotent ($A+A=A$, $AA=A$), Null ($A+1=1$, $A\cdot 0=0$), Involution ($(A')'=A$), Absorption ($A+AB=A$), and De Morgan's Laws ($(A+B)'=A'B'$, $(AB)'=A'+B'$).

## p-25e-q2ii | End-sem 2025-26 | U2 | 2 marks | topics: t-kmap | sim: kmap?vars=4&m=1,3,7&d=2
### Q
Write short answer on: Don't care conditions.
### A
A **don't-care condition** ($d$ or `X`) occurs for input combinations that never happen in practice (e.g. `1010–1111` in BCD) or whose output does not affect circuit operation. In a K-map, `X` may be treated as `1` if it enlarges a group of `1`s, or as `0` otherwise, reducing gate count.

## p-25e-q2iii | End-sem 2025-26 | U3 | 2 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
Write short answer on: Edge triggered Flip Flop.
### A
An **edge-triggered flip-flop** samples its control inputs and changes its output $Q$ only at the instant of a clock transition—either the rising edge ($0 \to 1$, positive-edge) or falling edge ($1 \to 0$, negative-edge)—preventing multiple output changes (race-around) during the clock pulse width.

## p-25e-q2iv | End-sem 2025-26 | U4 | 2 marks | topics: t-dac | sim: dac?kind=r2r&bits=4&d=1011
### Q
Write short answer on: Concept of D/A conversion.
### A
A **Digital-to-Analog Converter (DAC)** converts an $n$-bit binary code $b_{n-1}\dots b_0$ into a proportional analog voltage or current:
$$V_{out} = V_{FS} \sum_{i=0}^{n-1} b_i 2^{i-n}$$
Common realizations are the Binary Weighted Resistor DAC and the R-2R Ladder DAC.

## p-25e-q2v | End-sem 2025-26 | U5 | 2 marks | topics: t-memory | sim:
### Q
Write short answer on: Types of ROM.
### A
1. **Masked ROM:** Permanently programmed during IC fabrication.
2. **PROM (Programmable ROM):** One-time programmable by blowing internal fuses.
3. **EPROM (Erasable PROM):** Erased by UV light through a quartz window and reprogrammed.
4. **EEPROM / Flash ROM:** Electrically erasable and reprogrammable in-circuit.

## p-25e-q3 | End-sem 2025-26 | U1 | 8 marks | topics: t-numsys | sim: numsys?n=425&from=10
### Q
Perform the following conversion:
(i) $(425)_{10} = (?)_8$
(ii) $(10111011)_2 = (?)_{10}$
(iii) $(7\text{B}7)_{16} = (?)_{10}$
(iv) $(632)_8 = (?)_{16}$
### A
**(i) $(425)_{10} \to (?)_8$:**
- $425 \div 8 = 53$ remainder **$1$**
- $53 \div 8 = 6$ remainder **$5$**
- $6 \div 8 = 0$ remainder **$6$**
Reading remainders bottom-to-top: $\boxed{(651)_8}$.

**(ii) $(10111011)_2 \to (?)_{10}$:**
$$1\cdot 2^7 + 0\cdot 2^6 + 1\cdot 2^5 + 1\cdot 2^4 + 1\cdot 2^3 + 0\cdot 2^2 + 1\cdot 2^1 + 1\cdot 2^0$$
$$= 128 + 0 + 32 + 16 + 8 + 0 + 2 + 1 = \boxed{(187)_{10}}$$

**(iii) $(7\text{B}7)_{16} \to (?)_{10}$** (where $\text{B} = 11$):
$$7\cdot 16^2 + 11\cdot 16^1 + 7\cdot 16^0 = 7(256) + 176 + 7 = 1792 + 176 + 7 = \boxed{(1975)_{10}}$$

**(iv) $(632)_8 \to (?)_{16}$:**
1. Convert each octal digit to 3-bit binary: `6 = 110`, `3 = 011`, `2 = 010` $\implies (110011010)_2$.
2. Group into 4 bits from the right: `0001` `1001` `1010`.
3. Convert each 4-bit group to hex: `0001 = 1`, `1001 = 9`, `1010 = A`.
Result: $\boxed{(19\text{A})_{16}}$.

## p-25e-q4 | End-sem 2025-26 | U1 | 8 marks | topics: t-boolean | sim:
### Q
Describe the properties of Boolean Algebra using example.
### A
1. **Closure:** If $A, B \in \{0,1\}$, then $A+B \in \{0,1\}$ and $A\cdot B \in \{0,1\}$.
2. **Identity Element:** $A + 0 = A$ (additive identity `0`); $A \cdot 1 = A$ (multiplicative identity `1`). E.g. $1 + 0 = 1$, $0 \cdot 1 = 0$.
3. **Commutative Law:** $A + B = B + A$; $A \cdot B = B \cdot A$. E.g. $1+0 = 0+1 = 1$.
4. **Associative Law:** $(A+B)+C = A+(B+C)$; $(AB)C = A(BC)$.
5. **Distributive Law:** $A(B+C) = AB + AC$ and $A + BC = (A+B)(A+C)$.
   *Example:* Let $A=1, B=0, C=1$: LHS $= 1 + 0\cdot 1 = 1$; RHS $= (1+0)(1+1) = 1\cdot 1 = 1$.
6. **Complement Law:** $A + A' = 1$ and $A \cdot A' = 0$.
7. **Idempotent Law:** $A + A = A$ and $A \cdot A = A$.
8. **Absorption Law:** $A + AB = A$ and $A(A+B) = A$.
   *Example:* $A + AB = A(1 + B) = A \cdot 1 = A$.
9. **De Morgan's Laws:** $(A+B)' = A'B'$ and $(AB)' = A' + B'$.
   *Example:* Simplify $(X'Y)' = (X')' + Y' = X + Y'$.

## p-25e-q5 | End-sem 2025-26 | U2 | 8 marks | topics: t-kmap | sim: kmap?vars=4&m=3,4,5,6,7,12,13&d=2,9,10
### Q
Simplify the following function using K-map and draw the circuit of simplified expression:
$f(A,B,C,D) = \sum m(3,4,5,6,7,12,13)$ with don't care $d(A,B,C,D) = \sum m(2,9,10)$.
### A
**1. 4-Variable K-map:**
```text fig=kmap
         CD
AB \   00  01  11  10
00 |   0   0   1   X
01 |   1   1   1   1
11 |   1   1   0   0
10 |   0   X   0   X
```
**2. Grouping:**
- **Quad 1** `(4, 5, 12, 13)`: $A$ changes (`0,1`), $D$ changes (`0,1`), $B=1, C=0 \implies B C'$. Covers `4, 5, 12, 13`.
- **Quad 2** `(2, 3, 6, 7)` (using don't-care $m_2$): $B$ changes (`0,1`), $D$ changes (`0,1`), $A=0, C=1 \implies A' C$. Covers `3, 6, 7`.
- Don't-cares `9, 10` are unused (`0`). All required minterms `3,4,5,6,7,12,13` are covered.

**3. Simplified Expression:**
$$\boxed{f(A,B,C,D) = A'C + BC'}$$

**4. Logic Circuit:**
```text fig=de-ac-bc
A ---|>o---+
           +--[AND]--+
C ---------+         |
                     +--[OR]--- f = A'C + BC'
B ---------+         |
           +--[AND]--+
C ---|>o---+
```

## p-25e-q6 | End-sem 2025-26 | U2 | 8 marks | topics: t-adders | sim:
### Q
Design Full Adder Circuit using gates and explain its working in detail.
### A
A **Full Adder** adds three binary bits: augend $A$, addend $B$, and input carry $C_{in}$, producing Sum ($S$) and output Carry ($C_{out}$).

**1. Truth Table:**
| $A$ | $B$ | $C_{in}$ | $S$ | $C_{out}$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

**2. K-map Simplification:**
- $S = \sum m(1,2,4,7) = A'B'C_{in} + A'BC_{in}' + AB'C_{in}' + ABC_{in} = A \oplus B \oplus C_{in}$.
- $C_{out} = \sum m(3,5,6,7) = AB + BC_{in} + AC_{in} = AB + C_{in}(A \oplus B)$.

**3. Logic Diagram (Two Half Adders + OR Gate):**
```text fig=de-fa2ha
           HALF ADDER 1                  HALF ADDER 2
A ---+--[XOR]--- P = A^B ----+--[XOR]--- S = P ^ Cin
B ---+--[AND]--- AB          +--[AND]--- P.Cin
                 |           |              |
Cin -------------|-----------+              |
                 +----------[OR]------------+
                              |
                              +--- Cout = AB + P.Cin
```
**4. Working:** The first XOR gate computes partial sum $A \oplus B$; the second XOR adds $C_{in}$ to give $S$. The first AND gate produces carry $AB$ when both $A,B$ are `1`, while the second AND detects carry propagation $C_{in}(A \oplus B)$; the OR gate combines both to output $C_{out}$.

## p-25e-q7 | End-sem 2025-26 | U3 | 8 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
Explain the excitation tables of RS, D, JK and T flip flops. Write its applications also.
### A
An **excitation table** specifies the minimum required flip-flop input(s) to transition from present state $Q_n$ to desired next state $Q_{n+1}$.

**1. RS Flip-Flop Excitation Table:**
| $Q_n$ | $Q_{n+1}$ | $S$ | $R$ | Reason |
|---|---|---|---|---|
| 0 | 0 | 0 | X | Stay 0: Hold ($0,0$) or Reset ($0,1$) |
| 0 | 1 | 1 | 0 | Set required |
| 1 | 0 | 0 | 1 | Reset required |
| 1 | 1 | X | 0 | Stay 1: Hold ($0,0$) or Set ($1,0$) |

**2. JK Flip-Flop Excitation Table:**
| $Q_n$ | $Q_{n+1}$ | $J$ | $K$ | Reason |
|---|---|---|---|---|
| 0 | 0 | 0 | X | Hold ($0,0$) or Reset ($0,1$) |
| 0 | 1 | 1 | X | Set ($1,0$) or Toggle ($1,1$) |
| 1 | 0 | X | 1 | Reset ($0,1$) or Toggle ($1,1$) |
| 1 | 1 | X | 0 | Hold ($0,0$) or Set ($1,0$) |

**3. D & T Flip-Flop Excitation Tables:**
| $Q_n$ | $Q_{n+1}$ | $D$ | $T$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

(For D flip-flop, $D = Q_{n+1}$; for T flip-flop, $T = Q_n \oplus Q_{n+1}$.)

**Applications:**
- **RS:** Switch debouncing, basic control latches.
- **D:** Data storage registers, shift registers, pipeline buffers.
- **JK & T:** Synchronous/asynchronous counters, frequency dividers ($\div 2$), sequence generators.

## p-25e-q8 | End-sem 2025-26 | U3 | 8 marks | topics: t-counters | sim: counter?kind=sync&bits=3
### Q
Draw and discuss the synchronous counter in detail.
### A
In a **synchronous counter**, all flip-flops are triggered simultaneously by a single common clock pulse (`CLK`), eliminating the cumulative propagation delay of ripple counters.

**3-Bit Synchronous Up-Counter (using JK Flip-Flops):**
- State sequence: `000 -> 001 -> 010 -> 011 -> 100 -> 101 -> 110 -> 111 -> 000`.
- Excitation equations:
  - $FF_0$ toggles on every clock: $J_0 = K_0 = 1$.
  - $FF_1$ toggles when $Q_0 = 1$: $J_1 = K_1 = Q_0$.
  - $FF_2$ toggles when $Q_1 Q_0 = 1$: $J_2 = K_2 = Q_1 Q_0$.

```text fig=de-sync3
J0 = K0 = 1          J1 = K1 = Q0          J2 = K2 = Q1.Q0

 1 ---> [FF0] --Q0--+---> [FF1] --Q1--[AND]---> [FF2] --Q2
                    |                   ^
                    +-------------------+  (Q0 into the AND)

CLK ---> FF0, FF1, FF2 together (one common clock)
```

**Operation:** On each rising clock edge, $Q_0$ toggles (`0->1->0...`). When $Q_0=1$, $FF_1$ toggles on the next clock edge. When both $Q_1=1$ and $Q_0=1$, the AND gate enables $J_2=K_2=1$ so $FF_2$ toggles on the next edge.
**Advantages:** High operating speed (constant delay = $t_{pd(FF)} + t_{AND}$), glitch-free decoding, arbitrary count sequences easily designed via excitation tables.

## p-25e-q9 | End-sem 2025-26 | U4 | 8 marks | topics: t-adc | sim: adc?kind=sar&vin=5.3&vref=10&bits=4
### Q
Discuss the Successive Approximation A/D converter in detail. Write its advantages.
### A
A **Successive Approximation Register (SAR) ADC** converts an analog input $V_{in}$ into an $n$-bit binary code using binary search over $n$ clock cycles.

**Block Diagram:**
```text fig=de-sar
Vin --->(+) Comparator ---> [ SAR Logic ] ---> Digital Out
           ^                      |
        (-)|<----[ n-bit DAC ]<---+
```

**Working Principle:**
1. On receiving Start-of-Conversion (`SOC`), the SAR clears all bits except MSB, which is set to `1` (`100...0`).
2. The internal DAC outputs $V_{DAC} = V_{ref}/2$.
3. The comparator tests $V_{in}$ against $V_{DAC}$:
   - If $V_{in} \ge V_{DAC}$, comparator outputs `1` and SAR **keeps** the MSB at `1`.
   - If $V_{in} < V_{DAC}$, comparator outputs `0` and SAR **resets** the MSB to `0`.
4. The SAR moves to the next bit ($b_{n-2}$), sets it to `1`, and repeats step 3 down to the LSB ($b_0$).
5. After $n$ clock cycles, End-of-Conversion (`EOC`) goes active and the $n$-bit result is latched.

**Advantages:**
1. Constant, fast conversion time of just $n$ clock cycles regardless of $V_{in}$ magnitude.
2. High resolution (8–16 bits) with low power and single comparator hardware (e.g., ADC0804, ADC0808).
3. Good balance between speed (Flash) and accuracy/cost (Dual-Slope).

## p-25e-q10 | End-sem 2025-26 | U4 | 8 marks | topics: t-dac | sim: dac?kind=weighted&bits=4&d=1011
### Q
Discuss the Binary Weighted Register (Resistor) method of D/A conversion in detail. Discuss its advantages.
### A
The **Binary Weighted Resistor DAC** uses an inverting summing operational amplifier where each digital bit switches a weighted resistor connected to a precision reference voltage $V_{ref}$.

**Circuit (4-bit):**
```text fig=de-dacw
b3 (MSB) ---[ R ]---+
b2       ---[2R ]---+---(-)\
b1       ---[4R ]---+       >---+--- Vout
b0 (LSB) ---[8R ]---+   (+)/    |
                          |     |
                         GND   [Rf] (feedback)
```
Each switch connects its resistor to $-V_{ref}$ when $b_i = 1$ and to GND when $b_i = 0$.

**Working & Output Equation:**
Total summing current into the virtual ground node is:
$$I = V_{ref}\left(\frac{b_3}{R} + \frac{b_2}{2R} + \frac{b_1}{4R} + \frac{b_0}{8R}\right)$$
Thus, the output voltage is:
$$V_{out} = I \cdot R_f = V_{ref}\frac{R_f}{R}\left(b_3 + \frac{b_2}{2} + \frac{b_1}{4} + \frac{b_0}{8}\right)$$
(With $R_f = R/2$, $V_{out} = V_{ref}\frac{8b_3 + 4b_2 + 2b_1 + b_0}{16}$.)

**Advantages:**
1. Very simple circuit with minimal component count (1 resistor per bit + 1 op-amp).
2. High conversion speed (no sequential clock needed).
3. Easy to understand and analyze.
*(Limitation: Requires resistor ratio of $2^{n-1}:1$, making high-bit ICs difficult compared to R-2R ladder.)*

## p-25e-q11 | End-sem 2025-26 | U5 | 8 marks | topics: t-memory | sim:
### Q
Explain the different types of memory with its hierarchy in detail.
### A
**Memory Hierarchy:** Computer memory is organized in levels trading off **access speed**, **capacity**, and **cost per bit**:
```text fig=de-memory
  CPU Registers   <-- Fastest (~1 ns), Costliest, Bytes
  Cache (SRAM)    <-- Very fast (2-10 ns), KB - MB
  Main RAM (DRAM) <-- Moderate (30-60 ns), GB
  Secondary Disk  <-- Slow (ms), Cheapest/bit, TB
```
As we move up the hierarchy, access time decreases and cost per bit increases.

**Types of Semiconductor Memory:**
1. **RAM (Volatile Read/Write Memory):**
   - **SRAM (Static RAM):** 6-transistor flip-flop cell; retains data while powered without refresh; fast; used for CPU caches.
   - **DRAM (Dynamic RAM):** 1 transistor + 1 capacitor cell; high density, lower cost; capacitor leaks charge so requires periodic refresh; used for main memory.
2. **ROM (Non-Volatile Read-Only Memory):** Masked ROM, PROM (fuse-programmed), EPROM (UV-erasable), EEPROM / Flash (electrically erasable); stores firmware/BIOS.
3. **CAM (Content Addressable Memory):** Parallel hardware search by data value rather than address; used in cache tags and TLBs.
4. **Sequential Memories (e.g. CCD):** Access stored data serially in order.

## p-25e-q12 | End-sem 2025-26 | U5 | 8 marks | topics: t-pld | sim:
### Q
Explain the different PLD's in detail.
### A
**Programmable Logic Devices (PLDs)** are general-purpose ICs with programmable gate arrays configured by the user to implement custom digital logic.

**1. PROM (Programmable Read-Only Memory):**
- **Fixed AND array** (acts as an $n$-to-$2^n$ minterm decoder) + **Programmable OR array**.
- Best for functions with many minterms or lookup tables.

**2. PAL (Programmable Array Logic):**
- **Programmable AND array** + **Fixed OR array**.
- Faster and simpler than PLA, though product terms cannot be shared across outputs.

**3. PLA (Programmable Logic Array):**
- **Both AND and OR arrays are programmable**.
- Product terms can be shared across multiple output functions, giving maximum flexibility for multi-output SOP realization.

**4. CPLD (Complex PLD):**
- Contains multiple PAL-like macrocell blocks linked by a **Programmable Interconnect Array (PIA)**. Non-volatile with predictable timing.

**5. FPGA (Field Programmable Gate Array):**
- Consists of an array of **Configurable Logic Blocks (CLBs)** (using Look-Up Tables + flip-flops), programmable routing, and I/O blocks. SRAM-based, supports millions of gates and complex sequential systems.

## p-25ct2-q1 | CT-2 Oct 2025 | U2,U3 | 3 marks | topics: t-flipflops,t-mux-dec | sim: flipflop?type=SR
### Q
Explain the following:
a) RS Flip Flop  b) Encoder  c) Decoder
### A
**a) RS Flip-Flop:** A clocked 1-bit memory element formed by adding two 2-input AND gates before a NOR-based SR latch. Inputs $S=1, R=0$ set $Q=1$; $S=0, R=1$ reset $Q=0$; $S=0, R=0$ hold state; $S=1, R=1$ is forbidden.

**b) Encoder:** A combinational circuit with $2^n$ input lines and $n$ output lines that generates the binary code corresponding to the active input (e.g., 8-to-3 octal-to-binary encoder).

**c) Decoder:** A combinational circuit that converts an $n$-bit binary code into $2^n$ distinct minterm output lines (e.g., 3-to-8 decoder IC 74138), used in memory chip selection and display driving.

## p-25ct2-q2 | CT-2 Oct 2025 | U2 | 3 marks | topics: t-mux-dec | sim:
### Q
What is multiplexer? Write its applications.
### A
A **Multiplexer (MUX)** or data selector is a combinational circuit that selects one of $2^n$ data inputs ($I_0 \dots I_{2^n-1}$) and forwards it to a single output line $Y$ based on $n$ select lines ($S_{n-1}\dots S_0$). For a 4:1 MUX, $Y = S_1'S_0'I_0 + S_1'S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$.

**Applications:**
1. Data routing and bus sharing in CPUs.
2. Parallel-to-serial data conversion.
3. Implementing arbitrary Boolean functions without external logic gates.
4. Time-division multiplexing (TDM) in communication systems.

## p-25ct2-q3 | CT-2 Oct 2025 | U3 | 3 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
What is Excitation Table? Write the excitation table of RS and JK flip flops.
### A
An **excitation table** lists the required flip-flop input values needed to achieve a desired transition from present state $Q_n$ to next state $Q_{n+1}$.

| $Q_n$ | $Q_{n+1}$ | $S$ | $R$ | $J$ | $K$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | X | 0 | X |
| 0 | 1 | 1 | 0 | 1 | X |
| 1 | 0 | 0 | 1 | X | 1 |
| 1 | 1 | X | 0 | X | 0 |

## p-25ct2-q4 | CT-2 Oct 2025 | U3 | 3 marks | topics: t-counters | sim: counter?kind=ripple&bits=3
### Q
Draw and discuss the Ripple counter in detail.
### A
A **Ripple (Asynchronous) Counter** applies the external clock `CLK` only to the LSB flip-flop (`FF0`). Each subsequent flip-flop is clocked by the output ($Q$ or $Q'$) of the preceding flip-flop, so state changes "ripple" through the chain.

**3-bit Ripple Up-Counter (Negative-Edge Triggered JK, $J=K=1$):**
```text fig=de-ripple
CLK ---> [FF0 Q0]o---> [FF1 Q1]o---> [FF2 Q2]
          J=K=1         J=K=1         J=K=1
```
- **Working:** `FF0` toggles on every falling edge of `CLK` ($Q_0$ frequency $= f_{CLK}/2$). Every falling edge of $Q_0$ toggles `FF1` ($f_{CLK}/4$), and every falling edge of $Q_1$ toggles `FF2` ($f_{CLK}/8$).
- **Count Sequence:** `000 -> 001 -> 010 -> 011 -> 100 -> 101 -> 110 -> 111 -> 000`.
- **Limitation:** Total propagation delay is $n \cdot t_{pd}$, limiting maximum clock frequency.

## p-25ct2-q5 | CT-2 Oct 2025 | U3 | 3 marks | topics: t-registers | sim:
### Q
Explain the concept of serial data transfer in detail.
### A
**Serial data transfer** moves an $n$-bit word between two registers one bit at a time over a single wire using shift registers and a common gated clock.

```text fig=de-transfer
  +---> [ Register A (4-bit) ] ---> [ Register B (4-bit) ]
  |           (SO)                   (SI)
  +------------+   (recirculate to preserve A)
```
- When `Shift Control = 1`, each clock pulse shifts all bits right by 1 position: the LSB of A enters the MSB of B, and A's output loops back to A's serial input so A's contents are preserved.
- After $n$ clock pulses (4 pulses for 4-bit registers), Register B holds an exact copy of Register A. Uses minimal wiring compared to parallel transfer.

## p-25ct2-q6 | CT-2 Oct 2025 | U2 | 3 marks | topics: t-adders | sim:
### Q
Draw and discuss the 4 bits binary parallel adder in detail.
### A
A **4-bit Binary Parallel Adder** adds two 4-bit binary numbers $A = A_3 A_2 A_1 A_0$ and $B = B_3 B_2 B_1 B_0$ simultaneously by cascading four Full Adders ($FA_0$ to $FA_3$).

```text fig=de-rca
      A3 B3       A2 B2       A1 B1       A0 B0
       |  |        |  |        |  |        |  |
C4 <--[FA3]<--C3--[FA2]<--C2--[FA1]<--C1--[FA0]<-- C0 (0)
        |           |           |           |
       S3          S2          S1          S0
```
- **Working:** Initial carry $C_0 = 0$. $FA_0$ adds $A_0, B_0, C_0$ to produce $S_0$ and $C_1$. $C_1$ feeds $FA_1$, and so on up to $FA_3$, producing 4-bit sum $S_3 S_2 S_1 S_0$ and final carry $C_4$.
- Built on a single MSI chip such as **IC 7483**. Total delay equals $4 \times t_{FA}$ due to carry ripple.

## p-25ct2-q7 | CT-2 Oct 2025 | U4 | 3 marks | topics: t-adc | sim: adc?kind=sar&vin=5.3&vref=10&bits=4
### Q
Discuss the process of Analog to Digital Conversion?
### A
Converting a continuous analog signal $V_{in}$ into an $n$-bit digital code involves four stages:
1. **Sampling:** Measuring $V_{in}$ at discrete uniform intervals $T_s$ obeying the Nyquist criterion ($f_s \ge 2f_{\max}$).
2. **Holding (Sample & Hold):** Charging a capacitor $C_H$ and buffering it so $V_{in}$ stays constant during conversion.
3. **Quantization:** Rounding the continuous held voltage to the nearest of $2^n$ discrete amplitude levels separated by step size $Q = V_{ref}/2^n$.
4. **Encoding:** Assigning a unique $n$-bit binary code to each quantized level.

## p-25ct1-q1 | CT-1 Aug 2025 | U1 | 3 marks | topics: t-numsys | sim: numsys?n=653&from=10
### Q
Convert the following:
a) $653 = (\ )_8$  b) $572 = (\ )_2$  c) $\text{E0A} = (\ )_{10}$
### A
**a) $(653)_{10} \to (?)_8$:**
- $653 \div 8 = 81$ R **$5$**
- $81 \div 8 = 10$ R **$1$**
- $10 \div 8 = 1$ R **$2$**
- $1 \div 8 = 0$ R **$1$**
Result: $\boxed{(1215)_8}$.

**b) $(572)_{10} \to (?)_2$:**
$572 = 512 + 32 + 16 + 8 + 4 = 2^9 + 2^5 + 2^4 + 2^3 + 2^2 = \boxed{(1000111100)_2}$.

**c) $(\text{E0A})_{16} \to (?)_{10}$** ($\text{E}=14, \text{A}=10$):
$$14 \times 16^2 + 0 \times 16^1 + 10 \times 16^0 = 14(256) + 0 + 10 = 3584 + 10 = \boxed{(3594)_{10}}$$

## p-25ct1-q2 | CT-1 Aug 2025 | U1 | 3 marks | topics: t-boolean | sim:
### Q
Write the postulates & theorems of Boolean algebra.
### A
Same as [p-25e-q2i](#p-25e-q2i) and [p-25e-q4](#p-25e-q4) — state Huntington's postulates (closure, identity, commutative, distributive, complement) along with idempotent, null, involution, absorption, consensus, and De Morgan's theorems.

## p-25ct1-q3 | CT-1 Aug 2025 | U1 | 3 marks | topics: t-boolean | sim:
### Q
Convert the following Boolean expression in sum of minterms:
$Y(WZ'X + XZ) + XZ$
### A
Assuming 4 variables $(W, X, Y, Z)$:
1. Simplify first:
   $$F = WXYZ' + XYZ + XZ = WXYZ' + XZ(Y + 1) = WXYZ' + XZ$$
2. Expand $WXYZ'$: already a minterm $m_{14}$ ($1110$).
3. Expand $XZ$ for missing variables $W, Y$:
   $$XZ(W + W')(Y + Y') = WXYZ + WXY'Z + W'XYZ + W'XY'Z$$
   which corresponds to binary `1111` ($15$), `1101` ($13$), `0111` ($7$), `0101` ($5$).
4. Combine all unique minterms:
   $$\boxed{F(W,X,Y,Z) = \sum m(5, 7, 13, 14, 15)}$$

## p-25ct1-q4 | CT-1 Aug 2025 | U2 | 3 marks | topics: t-kmap | sim: kmap?vars=4&m=0,2,3,6,7&d=5,8,10,11,15
### Q
Simplify the following using K-map:
$F = A'B'D' + A'CD + A'BC$
$d = A'BC'D + ACD + AB'D'$
### A
**1. Expand to Minterms $(A,B,C,D)$:**
- $F$: $A'B'D' \to (0,2)$, $A'CD \to (3,7)$, $A'BC \to (6,7) \implies F = \sum m(0, 2, 3, 6, 7)$.
- $d$: $A'BC'D \to (5)$, $ACD \to (11,15)$, $AB'D' \to (8,10) \implies d = \sum m(5, 8, 10, 11, 15)$.

**2. K-map:**
```text fig=kmap
         CD
AB \   00  01  11  10
00 |   1   0   1   1
01 |   0   X   1   1
11 |   0   0   X   0
10 |   X   0   X   X
```
**3. Grouping:**
- **Quad** `(2, 3, 6, 7)` $\implies A'C$ (covers `2, 3, 6, 7`).
- **Quad** `(0, 2, 8, 10)` using don't-cares `8, 10` $\implies B'D'$ (covers `0, 2`).

**Simplified Expression:**
$$\boxed{F = A'C + B'D'}$$

## p-25ct1-q5 | CT-1 Aug 2025 | U2 | 3 marks | topics: t-comp-code | sim:
### Q
Design the BCD to Excess-3 code convertor?
### A
For each valid BCD digit $B_3 B_2 B_1 B_0$ (`0000` to `1001`), Excess-3 output is $E_3 E_2 E_1 E_0 = \text{BCD} + 3$; inputs `10–15` are don't-cares.

| BCD ($B_3 B_2 B_1 B_0$) | Excess-3 ($E_3 E_2 E_1 E_0$) |
|---|---|
| `0000` (0) | `0011` (3) |
| `0001` (1) | `0100` (4) |
| `0010` (2) | `0101` (5) |
| `0011` (3) | `0110` (6) |
| `0100` (4) | `0111` (7) |
| `0101` (5) | `1000` (8) |
| `0110` (6) | `1001` (9) |
| `0111` (7) | `1010` (10) |
| `1000` (8) | `1011` (11) |
| `1001` (9) | `1100` (12) |

Simplifying each output via 4-variable K-maps with $d(10,11,12,13,14,15)$:
- $E_0 = B_0'$
- $E_1 = B_1 B_0 + B_1' B_0' = (B_1 \oplus B_0)'$
- $E_2 = B_2' B_1 + B_2' B_0 + B_2 B_1' B_0' = B_2 \oplus (B_1 + B_0)$
- $E_3 = B_3 + B_2 B_1 + B_2 B_0 = B_3 + B_2(B_1 + B_0)$

## p-25ct1-q6 | CT-1 Aug 2025 | U2 | 3 marks | topics: t-adders | sim:
### Q
Discuss the Design procedure of combinational circuits with suitable example?
### A
**Combinational Design Steps:**
1. **Problem Specification:** Determine the required number of inputs and outputs and assign letter symbols.
2. **Truth Table:** Tabulate output values for all $2^n$ input combinations.
3. **Simplification:** Obtain minimized Boolean expressions for each output using K-maps or Boolean algebra.
4. **Logic Diagram:** Draw the gate-level circuit from the simplified expressions and verify it.

**Example (Half Adder):** Inputs $A, B$; outputs Sum $S$, Carry $C$. Truth table gives $S=1$ for `01, 10` ($S = A \oplus B$) and $C=1$ for `11` ($C = AB$). Circuit uses 1 XOR gate and 1 AND gate.

## p-25ct1-q7 | CT-1 Aug 2025 | U2 | 3 marks | topics: t-adders | sim:
### Q
Explain the concept of Carry propagation and draw the circuit?
### A
In an $n$-bit ripple-carry parallel adder, stage $i$ cannot compute its final sum $S_i$ and carry $C_{i+1}$ until the carry $C_i$ ripples through all earlier stages $0 \dots i-1$. This delay ($n \cdot t_{carry}$) is **carry propagation delay**, which limits adder speed.

**Carry Look-Ahead (CLA) Solution:** Define **Carry Generate** $G_i = A_i B_i$ and **Carry Propagate** $P_i = A_i \oplus B_i$. Then $C_{i+1} = G_i + P_i C_i$, allowing all carries to be computed in parallel in two gate levels:
$$C_1 = G_0 + P_0 C_0, \quad C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$$
```text fig=de-c1
P0 --[AND]--+--[OR]--- C1
C0 --+      |
G0 ---------+
```

## p-24e-q1_1 | End-sem 2024-25 | U1 | 1 mark | topics: t-codes | sim:
### Q
How many BCD numbers can be stored in one memory location?
a) 4  b) 6  c) 2  d) 8
### A
Each BCD digit takes 4 bits. In a standard byte-addressable memory (1 location = 1 byte = 8 bits), **2** packed BCD digits can be stored per memory location.
Correct option: **c) 2**.

## p-24e-q1_2 | End-sem 2024-25 | U1 | 1 mark | topics: t-gates | sim:
### Q
How many entries will be in the truth table of 4 input NAND gate?
a) 4  b) 16  c) 32  d) 8
### A
For $n = 4$ inputs, the truth table has $2^4 = \boxed{16}$ rows.
Correct option: **b) 16**.

## p-24e-q1_3 | End-sem 2024-25 | U1 | 1 mark | topics: t-numsys | sim: numsys?n=101001&from=2
### Q
What is the addition of the binary number $101001 + 010011 = ?$
a) 010100  b) 111100  c) 000111  d) 101110
### A
`101001` ($41$) + `010011` ($19$) = `111100` ($60$).
Correct option: **b) 111100**.

## p-24e-q1_4 | End-sem 2024-25 | U3 | 1 mark | topics: t-flipflops | sim: flipflop?type=JK
### Q
Which one is the toggle mode of JK flip flop?
a) $J=0, K=1$  b) $J=1, K=1$  c) $J=0, K=0$  d) $J=1, K=0$
### A
In a JK flip-flop, $Q_{n+1} = Q_n'$ (toggle) when **$J = 1, K = 1$**.
Correct option: **b) $J=1, K=1$**.

## p-24e-q1_5 | End-sem 2024-25 | U4 | 1 mark | topics: t-dac | sim:
### Q
What is a digital-to-analog converter?
a) It stores digital data on the computer.
b) It converts alternating current (AC) into direct current (DC).
c) It converts electrical power into mechanical power.
d) It takes the digital data from an audio CD and converts it to a useful form.
### A
A DAC converts digital binary data (such as PCM audio samples on a CD) into continuous analog voltage/sound.
Correct option: **d)**.

## p-24e-q1_6 | End-sem 2024-25 | U1 | 1 mark | topics: t-families | sim:
### Q
Which logic unit is the fastest of all the logic families?
a) DTL  b) TTL  c) ECL  d) CMOS
### A
**ECL (Emitter-Coupled Logic)** avoids transistor saturation, giving the shortest propagation delay ($\sim 1\text{ ns}$).
Correct option: **c) ECL**.

## p-24e-q1_7 | End-sem 2024-25 | U1 | 1 mark | topics: t-numsys | sim:
### Q
2's complement of `10101011` is:
a) `01010101`  b) `00111100`  c) `10101011`  d) `10101100`
### A
1's complement of `10101011` is `01010100`; adding `1` gives `01010101`.
Correct option: **a) `01010101`**.

## p-24e-q1_8 | End-sem 2024-25 | U2 | 1 mark | topics: t-adders | sim:
### Q
The number of full adders required to add two $M$-bit numbers:
a) $M$  b) $M-1$  c) $M+1$  d) $2$
### A
An $M$-bit parallel ripple-carry adder uses **$M$** full adders (one per bit position).
Correct option: **a) $M$**.

## p-24e-q1_9 | End-sem 2024-25 | U1 | 1 mark | topics: t-families | sim:
### Q
The power consumption is least for the ............ logic gate family:
a) ECL  b) TTL  c) CMOS  d) DCTL
### A
**CMOS** draws virtually zero static current (only during switching), making its power consumption the lowest.
Correct option: **c) CMOS**.

## p-24e-q1_10 | End-sem 2024-25 | U4 | 1 mark | topics: t-adc | sim:
### Q
The number of comparators required in an 8-bit flash-type A/D converter is:
a) 256  b) 255  c) 64  d) 8
### A
An $n$-bit flash ADC requires $2^n - 1$ comparators: $2^8 - 1 = \boxed{255}$.
Correct option: **b) 255**.

## p-24e-q2i | End-sem 2024-25 | U1 | 2 marks | topics: t-boolean | sim:
### Q
Write short answer on: Boolean theorems and postulates.
### A
Same as [p-25e-q2i](#p-25e-q2i) — see that answer.

## p-24e-q2ii | End-sem 2024-25 | U2 | 2 marks | topics: t-kmap | sim:
### Q
Write short answer on: Concept of don't care condition.
### A
Same as [p-25e-q2ii](#p-25e-q2ii) — see that answer.

## p-24e-q2iii | End-sem 2024-25 | U3 | 2 marks | topics: t-counters | sim: counter?kind=ripple&bits=3
### Q
Write short answer on: Applications of counter.
### A
Counters are used for: (1) frequency division ($\div 2^n$ or $\div N$), (2) digital clocks and timers, (3) event/pulse counting, (4) measuring frequency and time periods, and (5) driving ramp/counter ADCs.

## p-24e-q2iv | End-sem 2024-25 | U4 | 2 marks | topics: t-adc | sim:
### Q
Write short answer on: Applications of ADC.
### A
ADCs convert real-world analog sensor signals into digital data for: (1) digital multimeters and oscilloscopes, (2) audio/video recording and DSP, (3) temperature/pressure microcontroller sensing, and (4) medical imaging and wireless receivers.

## p-24e-q2v | End-sem 2024-25 | U5 | 2 marks | topics: t-memory | sim:
### Q
Write short answer on: Memory Organization.
### A
**Memory organization** arranges storage cells into $2^k$ addressable words of $m$ bits each ($2^k \times m$), accessed via a $k$-bit address decoder, bidirectional data lines, and `RD`/`WR`/`CS` control lines, with capacity or word width expandable by combining multiple chips.

## p-24e-q3 | End-sem 2024-25 | U1 | 8 marks | topics: t-numsys | sim: numsys?n=4523&from=10
### Q
Perform the following conversion:
(i) $(4523)_{10} = (?)_8$
(ii) $(11001011)_2 = (?)_{10}$
(iii) $(6\text{E}8)_{16} = (?)_{10}$
(iv) $(4526)_8 = (?)_{16}$
### A
**(i) $(4523)_{10} \to (?)_8$:**
- $4523 \div 8 = 565$ R **$3$**
- $565 \div 8 = 70$ R **$5$**
- $70 \div 8 = 8$ R **$6$**
- $8 \div 8 = 1$ R **$0$**
- $1 \div 8 = 0$ R **$1$**
Result: $\boxed{(10653)_8}$.

**(ii) $(11001011)_2 \to (?)_{10}$:**
$$128 + 64 + 0 + 0 + 8 + 0 + 2 + 1 = \boxed{(203)_{10}}$$

**(iii) $(6\text{E}8)_{16} \to (?)_{10}$** ($\text{E}=14$):
$$6\cdot 16^2 + 14\cdot 16^1 + 8\cdot 16^0 = 1536 + 224 + 8 = \boxed{(1768)_{10}}$$

**(iv) $(4526)_8 \to (?)_{16}$:**
- Octal to 3-bit binary: `4=100`, `5=101`, `2=010`, `6=110` $\implies 100101010110_2$.
- Group into 4 bits from right: `1001` `0101` `0110` = `9 5 6`.
Result: $\boxed{(956)_{16}}$.

## p-24e-q4 | End-sem 2024-25 | U1 | 8 marks | topics: t-gates | sim:
### Q
Explain the NAND implementation using suitable example?
### A
Because NAND is a **universal gate**, any Boolean function in Sum of Products (SOP) form can be implemented using a two-level **NAND–NAND** network instead of AND–OR gates.

**Method:**
1. Write $F$ in simplified SOP form.
2. Take double complement: $F = (F')'$. By De Morgan's law, an AND-OR structure becomes NAND-NAND:
   $$F = AB + CD = ((AB + CD)')' = ((AB)' \cdot (CD)')'$$
3. Any single literal feeding the final OR gate is inverted with a 1-input NAND gate (tied inputs).

**Example:** Realize $F = AB + C$:
- Level 1: NAND1 computes $(AB)'$; NAND2 (inputs tied to $C$) computes $C'$.
- Level 2: NAND3 combines them: $((AB)' \cdot C')' = AB + C$.
```text fig=de-nand-abc
A ---+
     [NAND1]--- (AB)' ---+
B ---+                   |
                         +--[NAND3]--- F = ((AB)'.C')' = AB + C
C --+--+                 |
    |  [NAND2]--- C' ----+
    +--+   (both inputs tied to C)
```

## p-24e-q5 | End-sem 2024-25 | U2 | 8 marks | topics: t-kmap | sim: kmap?vars=4&m=1,3,4,6,9,11,14&d=0,5,7,15
### Q
Simplify the following function using K-map and draw the circuit of simplified expression:
$F(w,x,y,z) = \sum m(1,3,4,6,9,11,14)$ with $d(w,x,y,z) = \sum m(0,5,7,15)$.
### A
**1. K-map:**
```text fig=kmap
         yz
wx \   00  01  11  10
00 |   X   1   1   0
01 |   1   X   X   1
11 |   0   0   X   1
10 |   0   1   1   0
```
**2. Grouping:**
- **Quad 1** `(1, 3, 9, 11)`: $x'z$ (covers `1, 3, 9, 11`).
- **Quad 2** `(4, 5, 6, 7)` (using $d_5, d_7$): $w'x$ (covers `4, 6`).
- **Quad 3** `(6, 7, 14, 15)` (using $d_7, d_{15}$): $xy$ (covers `6, 14`).

**3. Simplified Expression:**
$$\boxed{F(w,x,y,z) = w'x + x'z + xy}$$
*(Alternative minimal form: $w'y' + x'z + xy$ using quad `(0,1,4,5)` for `4` instead of `(4,5,6,7)`.)*

**4. Logic Circuit:** Three 2-input AND gates forming $w'x$, $x'z$, and $xy$ feeding a 3-input OR gate (with inverters for $w'$ and $x'$).

## p-24e-q6 | End-sem 2024-25 | U2 | 8 marks | topics: t-adders | sim:
### Q
Design Full Adder Circuit using gates and explain its working in detail.
### A
Same as [p-25e-q6](#p-25e-q6) — see that answer.

## p-24e-q7 | End-sem 2024-25 | U3 | 8 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
Write and explain the excitation tables of RS, D, JK and T flip flops.
### A
Same as [p-25e-q7](#p-25e-q7) — see that answer.

## p-24e-q8 | End-sem 2024-25 | U3 | 8 marks | topics: t-counters | sim: counter?kind=sync&bits=3
### Q
Draw and discuss Up Down counter in detail.
### A
An **Up-Down Counter** counts either upwards (`0 -> 1 -> ... -> 7`) or downwards (`7 -> 6 -> ... -> 0`) depending on a mode control input $M$ (e.g., $M=1$ for Up, $M=0$ for Down).

**3-Bit Asynchronous Up/Down Counter:**
```text fig=de-updown
CLK -> [FF0] --> [AND-OR] --> [FF1] --> [AND-OR] --> [FF2]
                     ^                      ^
M (mode) ------------+----------------------+

M = 1: Q clocks the next flip-flop (count up)
M = 0: Q' clocks the next flip-flop (count down)
```
*(All flip-flops configured in toggle mode $J=K=1$, negative-edge triggered.)*
- **When $M = 1$ (Up mode):** $M'=0$, so $Q_i$ drives the clock of `FF(i+1)` $\implies$ counts `000, 001, 010, ..., 111`.
- **When $M = 0$ (Down mode):** $M'=1$, so $Q_i'$ drives the clock of `FF(i+1)` $\implies$ counts `111, 110, 101, ..., 000`.
In a **synchronous** up-down counter, all clocks are common and $T_1 = M Q_0 + M' Q_0'$, $T_2 = M Q_1 Q_0 + M' Q_1' Q_0'$.

## p-24e-q9 | End-sem 2024-25 | U4 | 8 marks | topics: t-dac | sim: dac?kind=weighted&bits=4&d=1011
### Q
Discuss the binary weighted Digital to Analog converter in detail?
### A
Same as [p-25e-q10](#p-25e-q10) — see that answer.

## p-24e-q10 | End-sem 2024-25 | U4 | 8 marks | topics: t-adc | sim:
### Q
Explain the dual slope Analog to Digital converter in detail?
### A
A **Dual-Slope ADC** converts an analog voltage $V_{in}$ into a digital count by measuring the time required to discharge an integrator using a known reference $-V_{ref}$.

**Block Diagram:**
```text fig=de-dualslope
Vin --\
      (SW)--[R]--[Integrator]--[Comp]--[Ctrl]--[Counter]
-Vref-/                                          ^
                                                CLK
```

**Working (Two Phases):**
1. **Integration Phase ($T_1$, fixed):** The switch connects $+V_{in}$ to the op-amp integrator for a fixed $2^n$ clock cycles ($T_1 = 2^n T_{clk}$). Integrator output ramps linearly to:
   $$V_A = -\frac{V_{in}}{RC} T_1$$
2. **De-integration Phase ($T_2$, measured):** At overflow, the switch connects $-V_{ref}$ and the counter resets to `0`. The integrator ramps back toward `0 V` at slope $+\frac{V_{ref}}{RC}$ until the comparator detects zero-crossing at time $T_2$:
   $$V_A + \frac{V_{ref}}{RC} T_2 = 0 \implies T_2 = T_1 \frac{V_{in}}{V_{ref}}$$
   Since $T_1 = 2^n T_{clk}$ and $T_2 = N \cdot T_{clk}$, the digital count is $N = 2^n \frac{V_{in}}{V_{ref}}$.

**Advantages:** Independent of $R$, $C$, and clock frequency drift; excellent rejection of 50/60 Hz mains noise (used in precision digital multimeters).

## p-24e-q11 | End-sem 2024-25 | U5 | 8 marks | topics: t-pld | sim:
### Q
Explain the Programmable Array Logic in detail? Write the difference between PAL and PLA?
### A
**PAL (Programmable Array Logic)** is a PLD consisting of a **programmable AND array** driving a **fixed OR array**, often followed by output macrocells (flip-flops/inverters). Each OR gate is permanently wired to a fixed subset of product terms, so product terms cannot be shared across outputs, making PALs simpler, faster, and cheaper than PLAs.

**PAL vs PLA:**
| Point | PAL | PLA |
|---|---|---|
| AND Array | Programmable | Programmable |
| OR Array | Fixed | Programmable |
| Product Term Sharing | Not possible | Possible across outputs |
| Speed | Faster (1 programmable plane) | Slower (2 programmable planes) |
| Cost & Complexity | Lower | Higher |

## p-24e-q12 | End-sem 2024-25 | U5 | 8 marks | topics: t-pld | sim:
### Q
Explain the Field Programmable Gate Array in detail?
### A
An **FPGA (Field Programmable Gate Array)** is a high-density, SRAM-based PLD capable of implementing complex combinational and sequential digital systems on a single chip.

**Architecture:**
```text fig=de-fpga
[IOB] [IOB] [IOB] [IOB]
[IOB] [CLB]==[CLB] [IOB]
       ||     ||
[IOB] [CLB]==[CLB] [IOB]   (== Routing Channels)
[IOB] [IOB] [IOB] [IOB]
```
1. **Configurable Logic Blocks (CLBs):** Each CLB contains **Look-Up Tables (LUTs)** (typically 4-to-6 input SRAM tables implementing any Boolean function), multiplexers, and **D Flip-Flops** for sequential logic.
2. **Programmable Interconnect / Routing:** Horizontal and vertical wire segments connected by programmable pass-transistor switch matrices.
3. **Input/Output Blocks (IOBs):** Configurable bidirectional pins supporting multiple voltage standards and tri-state buffers.

**Features:** Reprogrammable in-system (volatile SRAM configuration loaded from external flash at power-up), massive parallelism, ideal for prototyping ASICs, DSP, and soft processors.

## p-24ct2-q8 | CT-2 Oct 2024 | U2,U3 | 3 marks | topics: t-flipflops,t-mux-dec | sim: flipflop?type=JK
### Q
Explain the following:
a) Master Slave Flip Flop  b) Encoder  c) Multiplexer
### A
**a) Master-Slave Flip-Flop:** Consists of two gated flip-flops in cascade—the Master receives `CLK` and the Slave receives `CLK'`. When `CLK=1`, Master samples $J,K$ while Slave is disabled; on `CLK` falling to `0`, Master locks and Slave copies Master's state to $Q$, eliminating the JK race-around condition.

**b) Encoder & c) Multiplexer:** Same as [p-25ct2-q1](#p-25ct2-q1) and [p-25ct2-q2](#p-25ct2-q2) — see those answers.

## p-24ct2-q9 | CT-2 Oct 2024 | U2 | 3 marks | topics: t-qm | sim:
### Q
Simplify the Boolean expression using QM method:
$F(w,x,y,z) = \sum (0,1,3,7,8,9,11,15)$
### A
1. **Group by number of 1s:**
   - Index 0: `0 (0000)`
   - Index 1: `1 (0001)`, `8 (1000)`
   - Index 2: `3 (0011)`, `9 (1001)`
   - Index 3: `7 (0111)`, `11 (1011)`
   - Index 4: `15 (1111)`
2. **Pairwise Combine (1-dash):**
   `(0,1) 000-`, `(0,8) -000`, `(1,3) 00-1`, `(1,9) -001`, `(8,9) 100-`, `(3,7) 0-11`, `(3,11) -011`, `(9,11) 10-1`, `(7,15) -111`, `(11,15) 1-11`.
3. **Combine again (2-dashes = Prime Implicants):**
   - `(0,1,8,9) -> -00-` ($x'y'$)
   - `(1,3,9,11) -> -0-1` ($x'z$)
   - `(3,7,11,15) -> --11` ($yz$)
4. **PI Chart:** Columns `0, 8` are uniquely covered by $x'y'$ (EPI); columns `7, 15` are uniquely covered by $yz$ (EPI). Together $x'y'$ and $yz$ cover all 8 minterms `{0,1,8,9} U {3,7,11,15}`.

$$\boxed{F(w,x,y,z) = x'y' + yz}$$

## p-24ct2-q10 | CT-2 Oct 2024 | U2 | 3 marks | topics: t-mux-dec | sim:
### Q
What is Decoder? Write its applications.
### A
A **Decoder** is a combinational circuit that converts an $n$-bit binary input code into at most $2^n$ distinct output lines, where each output corresponds to a unique minterm ($D_i = m_i$).

**Applications:** Memory address decoding (selecting RAM/ROM chips), instruction opcode decoding in CPUs, 7-segment display driving (BCD-to-7-segment decoder), and implementing Boolean functions.

## p-24ct2-q11 | CT-2 Oct 2024 | U3 | 3 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
Write the excitation tables of the following:
i) RS Flip Flop  ii) JK Flip Flop  iii) T Flip Flop
### A
| $Q_n$ | $Q_{n+1}$ | $S$ | $R$ | $J$ | $K$ | $T$ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | X | 0 | X | 0 |
| 0 | 1 | 1 | 0 | 1 | X | 1 |
| 1 | 0 | 0 | 1 | X | 1 | 1 |
| 1 | 1 | X | 0 | X | 0 | 0 |

## p-24ct2-q12 | CT-2 Oct 2024 | U2 | 3 marks | topics: t-comp-code | sim:
### Q
Explain the magnitude comparator in detail.
### A
A **Digital Magnitude Comparator** compares two $n$-bit binary numbers $A$ and $B$ and activates one of three outputs: $A > B$, $A = B$, or $A < B$.

**2-Bit Comparator ($A=A_1 A_0$, $B=B_1 B_0$):**
Let $x_i = A_i B_i + A_i' B_i'$ (XNOR, true when $A_i = B_i$).
- $(A = B) = x_1 x_0$
- $(A > B) = A_1 B_1' + x_1 A_0 B_0'$
- $(A < B) = A_1' B_1 + x_1 A_0' B_0$

Cascading inputs ($I_{A>B}, I_{A=B}, I_{A<B}$) on MSI chips like **IC 7485** (4-bit comparator) allow comparing wider numbers.

## p-24ct2-q13 | CT-2 Oct 2024 | U3 | 3 marks | topics: t-registers | sim:
### Q
Explain the serial transfer of information from one register to other register in detail.
### A
Same as [p-25ct2-q5](#p-25ct2-q5) — see that answer.

## p-24ct2-q14 | CT-2 Oct 2024 | U3 | 3 marks | topics: t-counters | sim: counter?kind=ripple&bits=3
### Q
Draw and discuss ripple counter in detail.
### A
Same as [p-25ct2-q4](#p-25ct2-q4) — see that answer.

## p-23e-q1a | End-sem 2023-24 | U3 | 1 mark | topics: t-flipflops | sim: flipflop?type=SR
### Q
Which gates in Digital Circuits are required to convert a NOR-based SR latch to an SR flip-flop?
a) Two 2 input AND gates  b) Two 3 input AND gate  c) Two 2 input OR gates  d) Two 3 input OR gates
### A
To gate the $S$ and $R$ inputs with the clock (`CLK`), **two 2-input AND gates** ($S \cdot \text{CLK}$ and $R \cdot \text{CLK}$) are placed at the inputs of the cross-coupled NOR latch.
Correct option: **a) Two 2 input AND gates**.

## p-23e-q1b | End-sem 2023-24 | U3 | 1 mark | topics: t-flipflops | sim:
### Q
When does a negative level triggered flip-flop in Digital Electronics change its state?
a) When the clock is negative  b) When the clock is positive  c) When the inputs are all zero  d) When the inputs are all one
### A
A negative level-triggered flip-flop is active (transparent) whenever the clock signal is at its LOW (**negative**) level.
Correct option: **a) When the clock is negative**.

## p-23e-q1c | End-sem 2023-24 | U1 | 1 mark | topics: t-boolean | sim:
### Q
The expression for Absorption law is given by ............:
a) $A + AB = A$  b) $A + AB = B$  c) $AB + AA' = A$  d) $A + B = B + A$
### A
Absorption law states $A + AB = A(1 + B) = A$.
Correct option: **a) $A + AB = A$**.

## p-23e-q1d | End-sem 2023-24 | U1 | 1 mark | topics: t-boolean | sim:
### Q
$(A + B)(A' \cdot B') = ?$
a) 1  b) 0  c) $AB$  d) $AB'$
### A
$$(A + B)(A'B') = AA'B' + BA'B' = 0 + 0 = \boxed{0}$$
Correct option: **b) 0**.

## p-23e-q1e | End-sem 2023-24 | U1 | 1 mark | topics: t-gates | sim:
### Q
The Boolean expression $Y = (AB)'$ is logically equivalent to what single gate?
a) NAND  b) NOR  c) AND  d) OR
### A
$Y = (AB)'$ is the definition of a **NAND** gate.
Correct option: **a) NAND**.

## p-23e-q1f | End-sem 2023-24 | U1 | 1 mark | topics: t-gates | sim:
### Q
Which of the following logic expressions represents the logic diagram shown (top AND gate receives $A'$ and $B'$ via inverters; bottom AND gate receives $A$ and $B$; both feed an OR gate to $X$)?
a) $X = AB' + A'B$  b) $X = (AB)' + AB$  c) $X = (AB)' + A'B'$  d) $X = A'B' + AB$
### A
Top AND outputs $A'B'$; bottom AND outputs $AB$. The final OR gate produces $X = A'B' + AB$ (XNOR).
Correct option: **d) $X = A'B' + AB$**.

## p-23e-q1g | End-sem 2023-24 | U1 | 1 mark | topics: t-numsys | sim:
### Q
For subtracting 1 from 0, we use to take a ............ from neighbouring bits:
a) Carry  b) Borrow  c) Input  d) Output
### A
In binary subtraction, $0 - 1$ requires taking a **borrow** of $2$ ($10_2$) from the next higher bit.
Correct option: **b) Borrow**.

## p-23e-q1h | End-sem 2023-24 | U1,U2 | 1 mark | topics: t-codes,t-adders | sim:
### Q
The output sum of two decimal digits can be represented in ............:
a) Gray Code  b) Excess-3  c) BCD  d) Hexadecimal
### A
Decimal digits and their decimal sum are represented digitally in **BCD (Binary Coded Decimal)** using a BCD adder.
Correct option: **c) BCD**.

## p-23e-q1i | End-sem 2023-24 | U2 | 1 mark | topics: t-mux-dec | sim:
### Q
Which of the following gives the correct number of multiplexers required to build a $32 \times 1$ multiplexer?
a) Two $16 \times 1$ mux  b) Three $8 \times 1$ mux  c) Two $8 \times 1$ mux  d) Three $16 \times 1$ mux
### A
A $32 \times 1$ MUX has 32 data inputs, which are split across **two $16 \times 1$ multiplexers** (using the 5th select line on their Enable pins and ORing their outputs).
Correct option: **a) Two $16 \times 1$ mux**.

## p-23e-q1j | End-sem 2023-24 | U2 | 1 mark | topics: t-kmap | sim:
### Q
What is the group of 1s present in 8 cells of a K-map called?
a) Pair  b) Quad  c) Octet  d) Octave
### A
A group of 8 adjacent `1`s in a K-map is called an **Octet**.
Correct option: **c) Octet**.

## p-23e-q2i | End-sem 2023-24 | U1 | 2 marks | topics: t-codes | sim:
### Q
Write short answer on: Binary Coded Decimal.
### A
**Binary Coded Decimal (BCD)** represents each decimal digit `0–9` with its 4-bit binary equivalent (`0000` to `1001`). Codes `1010–1111` are invalid. Example: $(49)_{10} = (0100\ 1001)_{\text{BCD}}$.

## p-23e-q2ii | End-sem 2023-24 | U2 | 2 marks | topics: t-mux-dec | sim:
### Q
Write short answer on: Encoder.
### A
An **Encoder** is a combinational circuit with $2^n$ input lines and $n$ output lines that produces the $n$-bit binary code of the active input line (inverse of a decoder).

## p-23e-q2iii | End-sem 2023-24 | U3 | 2 marks | topics: t-registers | sim:
### Q
Write short answer on: Shift Registers.
### A
A **Shift Register** is a chain of $n$ D flip-flops sharing a common clock that shifts stored bits left or right by one position per clock pulse. Types: SISO, SIPO, PISO, and PIPO.

## p-23e-q2iv | End-sem 2023-24 | U4 | 2 marks | topics: t-adc | sim:
### Q
Write short answer on: Flash A/D Converter.
### A
A **Flash (Parallel Comparator) ADC** compares $V_{in}$ simultaneously against $2^n - 1$ reference taps on a resistor ladder using $2^n - 1$ comparators and a priority encoder. It is the **fastest ADC** (1 clock cycle), though hardware grows exponentially ($O(2^n)$).

## p-23e-q2v | End-sem 2023-24 | U5 | 2 marks | topics: t-memory | sim:
### Q
Write short answer on: RAM.
### A
**RAM (Random Access Memory)** is volatile read/write semiconductor memory allowing constant-time access to any address. **SRAM** uses flip-flops (fast, cache); **DRAM** uses capacitors (dense, needs refresh, main memory).

## p-23e-q3 | End-sem 2023-24 | U1 | 8 marks | topics: t-numsys | sim: numsys?n=235&from=10
### Q
Perform the following conversion:
(i) $(235)_{10} = (?)_8$
(ii) $(10101011)_2 = (?)_{10}$
(iii) $(\text{ED9})_{16} = (?)_{10}$
(iv) $(346)_8 = (?)_{16}$
### A
**(i) $(235)_{10} \to (?)_8$:**
$235 \div 8 = 29$ R **$3$**; $29 \div 8 = 3$ R **$5$**; $3 \div 8 = 0$ R **$3$** $\implies \boxed{(353)_8}$.

**(ii) $(10101011)_2 \to (?)_{10}$:**
$128 + 32 + 8 + 2 + 1 = \boxed{(171)_{10}}$.

**(iii) $(\text{ED9})_{16} \to (?)_{10}$** ($\text{E}=14, \text{D}=13$):
$14(256) + 13(16) + 9 = 3584 + 208 + 9 = \boxed{(3801)_{10}}$.

**(iv) $(346)_8 \to (?)_{16}$:**
`3=011, 4=100, 6=110` $\implies 011100110_2 \implies$ `0000 1110 0110` $= \boxed{(\text{E}6)_{16}}$.

## p-23e-q4 | End-sem 2023-24 | U1 | 8 marks | topics: t-boolean | sim:
### Q
Describe the Boolean laws and postulates in detail.
### A
Same as [p-25e-q4](#p-25e-q4) — see that answer.

## p-23e-q5 | End-sem 2023-24 | U2 | 8 marks | topics: t-kmap | sim: kmap?vars=4&m=0,3,5,6,8,10,11,14,15&d=1,7,9,13
### Q
Simplify the following function using K-map and draw the circuit of simplified expression:
$F(W,X,Y,Z) = \sum (0,3,5,6,8,10,11,14,15)$ & $d(W,X,Y,Z) = \sum (1,7,9,13)$.
### A
**1. K-map:**
```text fig=kmap
         YZ
WX \   00  01  11  10
00 |   1   X   1   0
01 |   0   1   X   1
11 |   0   X   1   1
10 |   1   X   1   1
```
**2. Grouping:**
- **Octet** `(1, 3, 5, 7, 9, 11, 13, 15)` (column `01` + column `11`): $Z$. Covers `3, 5, 11, 15`.
- **Quad 1** `(0, 1, 8, 9)` (corners/rows 00,10 & col 00,01): $X'Y'$. Covers `0, 8`.
- **Quad 2** `(6, 7, 14, 15)`: $XY$. Covers `6, 14`.
- **Quad 3** `(8, 9, 10, 11)`: $WX'$ (or `(10,11,14,15)`: $WY$). Covers `10`.

**3. Simplified Expression:**
$$\boxed{F(W,X,Y,Z) = WX' + X'Y' + XY + Z}$$
*(Circuit: Three 2-input AND gates for $WX', X'Y', XY$ plus direct line $Z$ fed into a 4-input OR gate.)*

## p-23e-q6 | End-sem 2023-24 | U2 | 8 marks | topics: t-comp-code | sim:
### Q
Discuss the digital comparator Circuit in detail.
### A
A **Digital Magnitude Comparator** compares two $n$-bit numbers $A$ and $B$ and produces three mutually exclusive outputs: $A > B$, $A = B$, and $A < B$.

**1. 1-Bit Comparator:**
- $(A = B) = A'B' + AB = (A \oplus B)'$ (XNOR)
- $(A > B) = AB'$
- $(A < B) = A'B$

**2. 4-Bit Magnitude Comparator (IC 7485):**
Let $x_i = A_i B_i + A_i' B_i'$ for $i = 3, 2, 1, 0$.
- $(A = B) = x_3 x_2 x_1 x_0$
- $(A > B) = A_3 B_3' + x_3 A_2 B_2' + x_3 x_2 A_1 B_1' + x_3 x_2 x_1 A_0 B_0'$
- $(A < B) = A_3' B_3 + x_3 A_2' B_2 + x_3 x_2 A_1' B_1 + x_3 x_2 x_1 A_0' B_0$

Comparison proceeds from MSB to LSB: if $A_3 \ne B_3$, that bit decides the result; if equal ($x_3 = 1$), the circuit checks bit 2, and so on.

## p-23e-q7 | End-sem 2023-24 | U3 | 8 marks | topics: t-flipflops | sim: flipflop?type=JK
### Q
Discuss the different types of flip flops with the help of characteristic table of each.
### A
A **flip-flop** is a clocked bistable 1-bit storage device.

**1. SR Flip-Flop:** $Q_{n+1} = S + R'Q_n$ ($SR=0$).
| $S$ | $R$ | $Q_{n+1}$ | State |
|---|---|---|---|
| 0 | 0 | $Q_n$ | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | Invalid |

**2. JK Flip-Flop:** $Q_{n+1} = JQ_n' + K'Q_n$. Resolves $1,1$ into **Toggle**.
| $J$ | $K$ | $Q_{n+1}$ | State |
|---|---|---|---|
| 0 | 0 | $Q_n$ | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | $Q_n'$ | Toggle |

**3. D Flip-Flop:** $Q_{n+1} = D$ ($D=0 \to 0$; $D=1 \to 1$). Eliminates invalid input; used in registers.

**4. T Flip-Flop:** $Q_{n+1} = T \oplus Q_n$ ($T=0 \to Q_n$; $T=1 \to Q_n'$). Used in counters and frequency dividers.

## p-23e-q8 | End-sem 2023-24 | U3 | 8 marks | topics: t-counters | sim: counter?kind=sync&bits=3
### Q
Describe the operation of Synchronous counter in detail.
### A
Same as [p-25e-q8](#p-25e-q8) — see that answer.

## p-23e-q9 | End-sem 2023-24 | U4 | 8 marks | topics: t-adc | sim: adc?kind=sar&vin=5.3&vref=10&bits=4
### Q
Draw and discuss the process of ADC in detail.
### A
An **Analog-to-Digital Converter (ADC)** converts a continuous analog signal into an $n$-bit discrete digital output through **Sampling**, **Holding**, **Quantization**, and **Encoding**.

```text fig=de-adc-chain
Analog Vin -> [Sample & Hold] -> [Quantizer] -> [Encoder]
```
1. **Sampling:** Captures $V_{in}$ at rate $f_s \ge 2f_{\max}$ (Nyquist theorem) to avoid aliasing.
2. **Sample & Hold:** Holds the sampled voltage steady on capacitor $C_H$ during conversion.
3. **Quantization:** Maps continuous amplitude to the nearest of $2^n$ discrete levels separated by step size $Q = V_{ref}/2^n$ (max error $\pm Q/2$).
4. **Encoding:** Outputs the $n$-bit binary code for the selected level.
Common architectures: Flash ADC (fastest), SAR ADC (balanced), and Dual-Slope ADC (highest noise immunity).

## p-23e-q10 | End-sem 2023-24 | U4 | 8 marks | topics: t-adc | sim: adc?kind=sar&vin=5.3&vref=10&bits=4
### Q
Explain the working of Successive Approximation A/D Converter.
### A
Same as [p-25e-q9](#p-25e-q9) — see that answer.

## p-23e-q11 | End-sem 2023-24 | U5 | 8 marks | topics: t-memory | sim:
### Q
Discuss the memory organization in detail.
### A
Same as [p-25e-q11](#p-25e-q11) — include the memory cell array ($2^k \times m$ words), address decoder, memory expansion (parallel chips for word size; decoder-selected `CS` for capacity), and the memory hierarchy.

## p-23e-q12 | End-sem 2023-24 | U5 | 8 marks | topics: t-pld | sim:
### Q
What are the different types of Programmable Logic Devices (PLD's).
### A
Same as [p-25e-q12](#p-25e-q12) — see that answer.

## p-23ct2-q1 | CT-2 Dec 2023 | U2,U3 | 3 marks | topics: t-flipflops,t-mux-dec | sim: flipflop?type=SR
### Q
Explain the following:
a) RS Flip Flop  b) Encoder  c) Decoder
### A
Same as [p-25ct2-q1](#p-25ct2-q1) — see that answer.

## p-23ct2-q2 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-kmap | sim: kmap?vars=4&m=2,3,5,6,7,8,9,12,13&d=1,4,14
### Q
Simplify the Boolean expression using K-map method:
$F(w,x,y,z) = \sum (2,3,5,6,7,8,9,12,13)$, $d(w,x,y,z) = \sum (1,4,14)$.
### A
**1. K-map:**
```text fig=kmap
         yz
wx \   00  01  11  10
00 |   0   X   1   1
01 |   X   1   1   1
11 |   1   1   0   X
10 |   1   1   0   0
```
**2. Grouping:**
- **Octet?** No full octet, but **Quad 1** `(8, 9, 12, 13)` $= wy'$ (covers `8, 9, 12, 13`).
- **Quad 2** `(2, 3, 6, 7)` $= w'y$ (covers `2, 3, 6, 7`).
- **Quad 3** `(4, 5, 6, 7)` (using $d_4$) $= w'x$ (covers `5`) — *or `(1,3,5,7)` $= w'z$*.

**Simplified Expression:**
$$\boxed{F(w,x,y,z) = w'x + w'y + wy'}$$

## p-23ct2-q3 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Design full adder by implementing the design procedure.
### A
Same as [p-25e-q6](#p-25e-q6) — state inputs/outputs, truth table, K-map simplification ($S = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$), and logic diagram.

## p-23ct2-q4 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Discuss the concept of Carry propagation in detail.
### A
Same as [p-25ct1-q7](#p-25ct1-q7) — see that answer.

## p-23ct2-q5 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-mux-dec | sim:
### Q
What is multiplexer? Write its applications.
### A
Same as [p-25ct2-q2](#p-25ct2-q2) — see that answer.

## p-23ct2-q6 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-comp-code | sim:
### Q
Explain the comparator in detail.
### A
Same as [p-24ct2-q12](#p-24ct2-q12) — see that answer.

## p-23ct2-q7 | CT-2 Dec 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Draw and discuss the 4 bits binary parallel adder in detail.
### A
Same as [p-25ct2-q6](#p-25ct2-q6) — see that answer.

## p-23ct1-q1 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-numsys | sim: numsys?n=459&from=10
### Q
Convert the following:
a) $(457)_8 = (\ )_{10}$  b) $459 = (\ )_2$  c) $\text{AE0} = (\ )_{10}$
### A
**a) $(457)_8 \to (\ )_{10}$:**
$$4\cdot 8^2 + 5\cdot 8^1 + 7\cdot 8^0 = 256 + 40 + 7 = \boxed{(303)_{10}}$$

**b) $(459)_{10} \to (\ )_2$:**
$$459 = 256 + 128 + 64 + 8 + 2 + 1 = 2^8 + 2^7 + 2^6 + 2^3 + 2^1 + 2^0 = \boxed{(111001011)_2}$$

**c) $(\text{AE0})_{16} \to (\ )_{10}$** ($\text{A}=10, \text{E}=14$):
$$10\cdot 16^2 + 14\cdot 16^1 + 0 = 2560 + 224 = \boxed{(2784)_{10}}$$

## p-23ct1-q2 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-boolean | sim:
### Q
Write the theorems of Boolean algebra.
### A
Same as [p-25e-q2i](#p-25e-q2i) — see that answer.

## p-23ct1-q3 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-boolean | sim:
### Q
Convert the following Boolean expression in sum of minterms:
$Y(WZ' + WZ) + XY$
### A
Assuming 4 variables $(W, X, Y, Z)$:
1. Simplify first:
   $$F = WY(Z' + Z) + XY = WY + XY$$
2. Expand $WY$ for missing variables $X, Z$:
   $$WY(X + X')(Z + Z') = WXYZ + WXYZ' + WX'YZ + WX'YZ'$$
   Minterms: `15, 14, 11, 10`.
3. Expand $XY$ for missing variables $W, Z$:
   $$XY(W + W')(Z + Z') = WXYZ + WXYZ' + W'XYZ + W'XYZ'$$
   Minterms: `15, 14, 7, 6`.
4. Combine unique minterms:
   $$\boxed{F(W,X,Y,Z) = \sum m(6, 7, 10, 11, 14, 15)}$$

## p-23ct1-q4 | CT-1 Nov 2023 | U2 | 3 marks | topics: t-kmap | sim: kmap?vars=4&m=1,2,3,9,10,11,15&d=5,7,8
### Q
Simplify the following using K-map:
$F = B'D + B'C + ABCD$
$d = A'BD + AB'C'D'$
### A
**1. Expand to Minterms $(A,B,C,D)$:**
- $F$: $B'D \to (1,3,9,11)$, $B'C \to (2,3,10,11)$, $ABCD \to (15) \implies F = \sum m(1,2,3,9,10,11,15)$.
- $d$: $A'BD \to (5,7)$, $AB'C'D' \to (8) \implies d = \sum m(5,7,8)$.

**2. K-map:**
```text fig=kmap
         CD
AB \   00  01  11  10
00 |   0   1   1   1
01 |   0   X   X   0
11 |   0   0   1   0
10 |   X   1   1   1
```
**3. Grouping:**
- **Quad 1** `(1, 3, 9, 11)`: $B'D$.
- **Quad 2** `(2, 3, 10, 11)`: $B'C$.
- **Quad 3** `(3, 7, 11, 15)` (using $d_7$): $CD$ (covers `15`).

**Simplified Expression:**
$$\boxed{F = B'C + B'D + CD}$$

## p-23ct1-q5 | CT-1 Nov 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Design the full adder?
### A
Same as [p-25e-q6](#p-25e-q6) — see that answer.

## p-23ct1-q6 | CT-1 Nov 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Discuss the design procedure of combinational circuits in detail?
### A
Same as [p-25ct1-q6](#p-25ct1-q6) — see that answer.

## p-23ct1-q7 | CT-1 Nov 2023 | U2 | 3 marks | topics: t-adders | sim:
### Q
Explain the concept of Carry propagation and draw the circuit?
### A
Same as [p-25ct1-q7](#p-25ct1-q7) — see that answer.

# Frequency
| Topic | Times asked | Papers |
|---|---|---|
| t-adders | 15 | End-sem 2025-26, CT-2 Oct 2025, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-2 Dec 2023, CT-1 Nov 2023 |
| t-boolean | 12 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-1 Nov 2023 |
| t-flipflops | 12 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-2 Oct 2024, End-sem 2023-24, CT-2 Dec 2023 |
| t-kmap | 10 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-2 Dec 2023, CT-1 Nov 2023 |
| t-numsys | 9 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-1 Nov 2023 |
| t-adc | 8 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, End-sem 2023-24 |
| t-mux-dec | 8 | CT-2 Oct 2025, CT-2 Oct 2024, End-sem 2023-24, CT-2 Dec 2023 |
| t-counters | 6 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-2 Oct 2024, End-sem 2023-24 |
| t-gates | 6 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-memory | 6 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-comp-code | 4 | CT-1 Aug 2025, CT-2 Oct 2024, End-sem 2023-24, CT-2 Dec 2023 |
| t-dac | 4 | End-sem 2025-26, End-sem 2024-25 |
| t-pld | 4 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-codes | 3 | End-sem 2024-25, End-sem 2023-24 |
| t-families | 3 | End-sem 2025-26, End-sem 2024-25 |
| t-registers | 3 | CT-2 Oct 2025, CT-2 Oct 2024, End-sem 2023-24 |
| t-qm | 1 | CT-2 Oct 2024 |
