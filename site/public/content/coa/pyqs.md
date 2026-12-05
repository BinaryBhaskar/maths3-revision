## p-25e-q1a | End-sem 2025-26 | U1 | 2 marks | topics: t-func-blocks | sim:
### Q
Explain functional blocks of a computer?
### A
A computer has four primary functional blocks:
1. **Input Unit:** Accepts external instructions and data and converts them to binary.
2. **Memory Unit:** Stores active programs and data (RAM/ROM/Cache).
3. **Central Processing Unit (CPU):** Consists of the **ALU** (arithmetic/logic execution), **Registers** (`PC`, `IR`, `MAR`, `MDR`, `AC`), and **Control Unit** (fetches/decodes instructions and generates timing/control signals).
4. **Output Unit:** Delivers processed results to external devices.

## p-25e-q1b | End-sem 2025-26 | U2 | 2 marks | topics: t-data-rep | sim: numsys?n=45.625&from=10
### Q
Define 1's complement and 2's complement representation.
### A
- **1's Complement:** Negative numbers are formed by inverting every bit (`0 <-> 1`) of the positive binary magnitude. Range for $n$ bits is $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ (has two representations for zero).
- **2's Complement:** Formed by taking the 1's complement and adding `1` to the LSB. Range for $n$ bits is $-2^{n-1}$ to $+(2^{n-1}-1)$, with a single zero (`000...0`).

## p-25e-q1c | End-sem 2025-26 | U5 | 2 marks | topics: t-mem-hier | sim:
### Q
What is memory hierarchy?
### A
**Memory hierarchy** organizes storage into levels from fastest/smallest/most expensive near the CPU to slowest/largest/cheapest further away: **Registers $\to$ Cache (SRAM) $\to$ Main Memory (DRAM) $\to$ Secondary Storage (SSD/HDD)**, exploiting locality of reference for high average speed at low cost.

## p-25e-q1d | End-sem 2025-26 | U4 | 2 marks | topics: t-hazards | sim: pipeline?stages=4&n=5
### Q
What is a pipeline hazard?
### A
A **pipeline hazard** is a situation that prevents the next instruction in the stream from executing in its designated clock cycle, causing a stall. The three types are **Structural** (hardware conflict), **Data** (operand dependency like RAW), and **Control** (branch/jump uncertainty).

## p-25e-q1e | End-sem 2025-26 | U5 | 2 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
What is cache hit and cache miss?
### A
- **Cache Hit:** The CPU finds the requested memory block inside the cache, avoiding slow main memory access.
- **Cache Miss:** The requested block is not in cache, forcing a slower fetch of that block from main memory into cache.

## p-25e-q2_1 | End-sem 2025-26 | U1 | 5 marks | topics: t-func-blocks | sim:
### Q
Distinguish between Computer Architecture and Computer Organization with appropriate example?
### A
| Point | Computer Architecture | Computer Organization |
|---|---|---|
| Definition | Programmer-visible attributes and logical behaviour (ISA) | Operational hardware units and interconnections realizing the architecture |
| Focus | *What* the system does (instructions, data types, addressing modes) | *How* it implements it (control signals, adders, buses, memory tech) |
| Visibility | Visible to assembly/compiler writers | Transparent to the programmer |
| Longevity | Remains stable across processor generations | Changes frequently with technology |

**Example:** Whether a CPU has a `MUL` instruction is an **architectural** choice; whether `MUL` is implemented using a dedicated Booth hardware multiplier or repeated additions is an **organizational** choice.

## p-25e-q2_2 | End-sem 2025-26 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Describe the stages involved in the Instruction Execution Cycle?
### A
Each instruction executes through four core stages:
```text
[Fetch] --> [Decode] --> [Op Fetch] --> [Execute] --> [Int]
   ^                                                    |
   +----------------------------------------------------+
```
1. **Fetch:** Place `PC` into `MAR`, read instruction from memory into `MDR`, load into `IR`, and increment `PC` (`PC <- PC + 1`).
2. **Decode:** Control Unit interprets the opcode and addressing mode bits in `IR`.
3. **Operand Fetch:** If indirect/memory operand, compute effective address into `MAR` and read operand into `MDR`.
4. **Execute:** Perform the ALU/register/branch operation and update status flags; then check pending interrupts before the next fetch.

## p-25e-q2_3 | End-sem 2025-26 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain RTL in Brief?
### A
**Register Transfer Language (RTL)** is a symbolic notation used to specify hardware micro-operations and data transfers among CPU registers.

**Key Components & Notation:**
- **Registers:** Denoted by uppercase letters (`R1`, `PC`, `MAR`, `IR`).
- **Transfer (`<-`):** `R2 <- R1` copies contents of `R1` to `R2` on a clock edge.
- **Conditional Control:** `P: R2 <- R1` executes the transfer only when control variable $P = 1$.
- **Micro-operations:** Arithmetic (`R3 <- R1 + R2`), Logic (`R1 <- R1 ^ R2`), Shift (`shl R1`).
- **Example (Instruction Fetch in RTL):**
  $T_0: \text{MAR} \leftarrow \text{PC}$
  $T_1: \text{MDR} \leftarrow M[\text{MAR}],\; \text{PC} \leftarrow \text{PC} + 1$
  $T_2: \text{IR} \leftarrow \text{MDR}$

## p-25e-q3_1 | End-sem 2025-26 | U2 | 5 marks | topics: t-add-sub | sim:
### Q
Explain the addition and subtraction of integers with examples.?
### A
In modern computers, signed integers are added and subtracted in **2's complement** using a parallel adder and XOR gates controlled by mode bit $M$ ($M=0$ for Add, $M=1$ for Subtract).

- **Addition ($M=0$):** $S = A + B$.
- **Subtraction ($M=1$):** $B$ is inverted via XOR ($B \oplus 1 = B'$) and $C_0 = 1$, computing $A + B' + 1 = A - B$.
- **Overflow Detection:** $V = C_n \oplus C_{n-1}$ (occurs if two same-sign numbers yield an opposite-sign sum).

**Examples (4-bit signed, range $-8$ to $+7$):**
1. **Addition ($+3 + (-5)$):** `0011 + 1011 = 1110` ($-2$ in 2's complement).
2. **Subtraction ($+7 - 5$):** $+7 + (-5) =$ `0111 + 1011 = 1 0010`. Discard carry `1`; $V = 1 \oplus 1 = 0 \implies \boxed{+2}$.

## p-25e-q3_2 | End-sem 2025-26 | U2 | 5 marks | topics: t-div-fp | sim: divide?kind=restoring&q=11&m=3&bits=4
### Q
Draw and explain the flow chart of Division Algorithm of two binary numbers.?
### A
**Restoring Binary Division** divides an $n$-bit unsigned dividend (`Q`) by divisor (`M`) using accumulator `A = 0` and counter `Count = n`:

```text
   [Start: A <- 0, Q <- Dividend, M <- Divisor, Count <- n]
                              |
                              v
                    [Shift Left A, Q]
                              |
                              v
                       [A <- A - M]
                        /         \
                  (A < 0)         (A >= 0)
                     /               \
          [Q0 <- 0; A <- A + M]   [Q0 <- 1]
                     \               /
                      v             v
                    [Count <- Count - 1]
                              | (loop while Count > 0)
                              v
               [Quotient = Q, Remainder = A]
```
**Working:** Each cycle shifts `AQ` left and trial-subtracts `M` from `A`. If `A` turns negative, the trial failed, so `Q0` is set to `0` and `A` is **restored** (`A + M`); otherwise `Q0 = 1`. After $n$ cycles, `Q` holds the quotient and `A` holds the remainder.

## p-25e-q3_3 | End-sem 2025-26 | U2 | 5 marks | topics: t-mult | sim: booth?m=7&q=-3&bits=4
### Q
Draw and explain the flow chart of Booth algorithm with Example?
### A
**Booth's Algorithm** multiplies two signed 2's complement numbers ($M \times Q$) uniformly by inspecting bit pair $(Q_0, Q_{-1})$.

```text
  [Init: A=0, Q_{-1}=0, M=Mult'cand, Q=Mult'er, Count=n]
                             |
                             v
                    [Check (Q0, Q_{-1})]
                    /        |         \
                (10)      (00 / 11)     (01)
                 /           |            \
         [A <- A - M]        |       [A <- A + M]
                 \           |            /
                  v          v           v
            [Arithmetic Right Shift A, Q, Q_{-1}]
                             |
                  [Count <- Count - 1] (if > 0 loop)
                             |
                             v
                    [Product = A, Q]
```
**Example ($M = +7 = 0111$, $Q = -3 = 1101$, 4-bit):**
1. Init: `A=0000, Q=1101, Q_{-1}=0`.
2. Step 1 (`10`): `A = A - M = 1001` $\to$ ASR: `A=1100, Q=1110, Q_{-1}=1`.
3. Step 2 (`01`): `A = A + M = 0011` $\to$ ASR: `A=0001, Q=1111, Q_{-1}=0`.
4. Step 3 (`10`): `A = A - M = 1010` $\to$ ASR: `A=1101, Q=0111, Q_{-1}=1`.
5. Step 4 (`11`): ASR only: `A=1110, Q=1011, Q_{-1}=1`.
Product `AQ = 1110 1011` $= \boxed{-21}$.

## p-25e-q4_1 | End-sem 2025-26 | U3 | 5 marks | topics: t-priv-int | sim:
### Q
What are privileged and non-privileged instruction?
### A
- **Privileged Instructions:** Can execute **only in Kernel/Supervisor mode**. They control critical system hardware such as `HLT`, direct I/O port access, modifying interrupt enable flags (`CLI`/`STI`), and updating page-table/memory-protection registers. Executing them in user mode triggers a hardware protection trap.
- **Non-Privileged Instructions:** Safe instructions allowed in **both User and Kernel modes**, including arithmetic (`ADD`, `SUB`), logic (`AND`, `OR`), user register transfers, and normal jumps. They maintain OS isolation and system security.

## p-25e-q4_2 | End-sem 2025-26 | U3 | 5 marks | topics: t-io-dma | sim:
### Q
What is DMA in computer systems?
### A
**Direct Memory Access (DMA)** is a high-speed I/O transfer mechanism in which a dedicated **DMA Controller** takes control of the system buses (`HOLD`/`HLDA`) and transfers data blocks directly between an I/O peripheral and Main Memory without involving the CPU for every word.

**Steps:**
1. CPU initializes the DMA controller (start memory address, word count, R/W direction) and continues other work.
2. DMA requests buses (`HOLD`); CPU releases buses (`HLDA`).
3. DMA transfers data directly (in **Burst** or **Cycle-Stealing** mode) and interrupts the CPU once the entire block transfer completes.

## p-25e-q4_3 | End-sem 2025-26 | U3 | 5 marks | topics: t-io-dma | sim:
### Q
What is the function of an I/O device interface?
### A
An **I/O Device Interface** bridges the gap between the CPU/system bus and peripheral devices:
1. **Speed Synchronization:** Buffers data to match the fast electronic CPU with slow electromechanical peripherals.
2. **Data Format Conversion:** Performs serial-to-parallel / parallel-to-serial and voltage-level conversions.
3. **Address Decoding:** Decodes port addresses so the CPU can select a specific device.
4. **Control & Status Reporting:** Provides status flags (`BUSY`, `READY`, `ERROR`) and command registers for handshaking (`STROBE`/`ACK`).

## p-25e-q5_1 | End-sem 2025-26 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
How does pipelined execution differ from non-pipelined execution?
### A
| Point | Non-Pipelined Execution | Pipelined Execution |
|---|---|---|
| Overlap | Sequential: next instruction starts only after current finishes | Concurrent: $k$ instructions overlap in $k$ stages |
| Throughput | Low ($1 / (k\tau)$) | High (approaches $1/\tau$, ~1 instruction/clock) |
| Hardware utilization | Each functional unit is idle most of the time | All stages stay busy simultaneously |
| Complexity | Simple control, no hazards | Needs inter-stage latches & hazard handling |

## p-25e-q5_2 | End-sem 2025-26 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
What is the purpose of pipeline stages. Explain with Example.?
### A
The purpose of **pipeline stages** is to divide a long instruction execution task into $k$ smaller, equal-time sub-operations separated by latches so different instructions execute concurrently, increasing **throughput** and **speedup** (ideally $k\times$).

**Example (4-stage pipeline: `IF`, `ID`, `EX`, `WB`):**
```text
Clock:  1    2    3    4    5    6
I1:   [IF] [ID] [EX] [WB]
I2:        [IF] [ID] [EX] [WB]
I3:             [IF] [ID] [EX] [WB]
```
While `I1` is in Execute (`EX`), `I2` is decoded (`ID`) and `I3` is fetched (`IF`). After an initial fill of 4 cycles, 1 instruction completes every clock cycle instead of every 4 cycles.

## p-25e-q5_3 | End-sem 2025-26 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
A four-stage pipeline has stage delays of 150 ns, 120 ns, 160 ns, and 140 ns, respectively. Each stage is separated by a register with a delay of 5 ns. Assuming a constant clocking rate, calculate the total time required to process 1000 data items using the pipeline.
### A
**Given:**
- Number of stages $k = 4$
- Stage delays: $150\text{ ns}, 120\text{ ns}, 160\text{ ns}, 140\text{ ns}$
- Inter-stage register delay $t_r = 5\text{ ns}$
- Number of data items $n = 1000$

**Step 1 — Clock Cycle Period ($\tau$):**
$$\tau = \max(150, 120, 160, 140) + t_r = 160 + 5 = 165\text{ ns}$$

**Step 2 — Total Time ($T$):**
$$T = (k + n - 1) \times \tau = (4 + 1000 - 1) \times 165\text{ ns} = 1003 \times 165\text{ ns} = \boxed{165,495\text{ ns}} \; (165.495\ \mu\text{s})$$

## p-25e-q6_1 | End-sem 2025-26 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
What is Cache memory. explain Direct mapping with example.?
### A
**Cache memory** is a small, ultra-fast SRAM buffer positioned between the CPU and main memory (DRAM) to store frequently accessed instructions and data, reducing average memory access time.

**Direct Mapping:** Each main memory block $j$ maps to exactly **one** fixed cache line $i = j \bmod C$ (where $C$ is the number of cache lines).
- Address format: `[ Tag | Line Index | Block Offset ]`.
- **Example:** Suppose Main Memory has 32 blocks ($0\text{–}31$) and Cache has 4 lines ($0\text{–}3$). Block `9` maps to line $9 \bmod 4 = 1$, and Block `13` also maps to line $13 \bmod 4 = 1$ (causing conflict if both are used alternately). Simple hardware (1 tag comparator), but susceptible to conflict misses.

## p-25e-q6_2 | End-sem 2025-26 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=set&lines=4&ways=2&refs=0,4,8,0
### Q
Explain Associative Mapping and Set Associative mapping with Example?
### A
**1. Fully Associative Mapping:** Any main memory block can be placed in **any** cache line.
- Address format: `[ Tag | Block Offset ]` (no line index field).
- **Example:** In a 4-line cache, blocks `0, 4, 8, 12` can all coexist simultaneously in lines `0–3`. Eliminates conflict misses, but requires parallel comparison of all tags simultaneously.

**2. $k$-Way Set-Associative Mapping:** Combines direct and associative mapping by dividing $C$ lines into $S = C / k$ sets of $k$ lines each. Block $j$ maps to set $s = j \bmod S$, and can reside in any of the $k$ ways within set $s$.
- Address format: `[ Tag | Set Index | Block Offset ]`.
- **Example (2-way, 4 lines $\implies 2$ sets):** Blocks `0` and `4` both map to Set `0` ($0 \bmod 2 = 0$, $4 \bmod 2 = 0$) and can reside together in the 2 ways of Set `0` without conflict.

## p-25e-q6_3 | End-sem 2025-26 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
Consider a direct-mapped cache of size 16 KB with a block size of 256 bytes and a main memory size of 128 KB; find the number of bits in the tag and the tag directory size.
### A
**Given:**
- Main memory size $= 128\text{ KB} = 2^7 \times 2^{10} = 2^{17}\text{ B} \implies$ Physical address $= 17\text{ bits}$.
- Block size $= 256\text{ B} = 2^8\text{ B} \implies$ Block offset $= 8\text{ bits}$.
- Cache size $= 16\text{ KB} = 2^{14}\text{ B}$.

**Step 1 — Number of Cache Lines & Line Index Bits:**
$$\text{Lines} = \frac{16\text{ KB}}{256\text{ B}} = \frac{2^{14}}{2^8} = 2^6 = 64\text{ lines} \implies \text{Line index} = 6\text{ bits}$$

**Step 2 — Tag Bits:**
$$\text{Tag bits} = 17 - 6 - 8 = \boxed{3\text{ bits}}$$

**Step 3 — Tag Directory Size:**
$$\text{Tag directory size} = \text{Lines} \times \text{Tag bits} = 64 \times 3 = \boxed{192\text{ bits}} \; (24\text{ bytes})$$

## p-25ct2-q1 | CT-2 Oct 2025 | U2 | 5 marks | topics: t-data-rep | sim: ieee754?x=-12.375&prec=32
### Q
Explain fixed-point & floating-point number system?
### A
**1. Fixed-Point Number System:**
- The binary point sits at a fixed, predetermined position (either integer or fixed fractional bits).
- Simple, fast hardware arithmetic, but limited dynamic range and precision.
- Example (Q4.4 8-bit fixed-point): `0011.1000` $= 3.5$.

**2. Floating-Point Number System (IEEE 754):**
- Represents numbers in normalized scientific form $(-1)^S \times (1.M) \times 2^{E - \text{Bias}}$, allowing both very small and very large values.
- **32-bit Single Precision:** 1-bit Sign ($S$), 8-bit Biased Exponent ($E$, $\text{Bias}=127$), 23-bit Mantissa ($M$).
- **64-bit Double Precision:** 1-bit Sign, 11-bit Exponent ($\text{Bias}=1023$), 52-bit Mantissa.
- Example: $-12.375 = -1.100011_2 \times 2^3 \implies S=1, E=130\,(10000010_2), M=1000110\dots0$.

## p-25ct2-q2 | CT-2 Oct 2025 | U2 | 5 marks | topics: t-add-sub | sim:
### Q
Draw and Explain flow diagram of integer addition and subtraction?
### A
For signed-magnitude (or 2's complement) hardware using registers `A`, `B`, signs `As`, `Bs`, and flip-flop `E`:

```text
         [Add: As, Bs]               [Subtract: As, Bs]
               |                             |
               v                             v (Bs <- Bs')
       (As == Bs ?) <------------------------+
         /       \
       Yes       No
       /           \
  [EA <- A + B]   [EA <- A + B' + 1]
  [AVF <- E]         /          \
                  (E == 1)     (E == 0)  [A < B]
                     |            |
                 (A == 0?)    [A <- A' + 1; As <- As']
                  /     \
              [As<-0]  [End]
```
**Explanation:** When signs match during addition (or differ during subtraction), magnitudes are added (`EA <- A + B`, `E` gives overflow `AVF`). When signs differ during addition (or match during subtraction), `B` is subtracted via 2's complement (`A + B' + 1`): if `E=1`, $A \ge B$ and `A` holds the result; if `E=0`, $A < B$, so we take 2's complement of `A` and flip sign `As`.

## p-25ct2-q3 | CT-2 Oct 2025 | U2 | 5 marks | topics: t-mult | sim: booth?m=7&q=-3&bits=4
### Q
Explain Booth's Algorithm for signed binary multiplication. Illustrate the step-by-step process for multiplying with example. Include all intermediate steps such as examining multiplier bits, adding/subtracting the multiplicand, and arithmetic shifts.
### A
Same as [p-25e-q3_3](#p-25e-q3_3) — see the full flowchart, bit-pair decision rules (`10 -> A-M`, `01 -> A+M`, `00/11 -> ASR only`), and complete 4-step trace for $7 \times (-3) = -21$.

## p-25ct2-q4 | CT-2 Oct 2025 | U2 | 5 marks | topics: t-mult | sim:
### Q
Explain the steps involved in the multiplication of two numbers represented in sign-magnitude form.
### A
**Sign-Magnitude (Shift-and-Add) Multiplication ($A, Q \leftarrow B \times Q$):**
1. **Determine Result Sign:** $S_{\text{res}} = B_s \oplus Q_s$.
2. **Initialize:** Accumulator $A = 0$, Carry $E = 0$, Multiplier in $Q$, Multiplicand magnitude in $B$, Sequence Counter $SC = n$ (number of magnitude bits).
3. **Inspect LSB $Q_0$:**
   - If $Q_0 = 1$: add multiplicand to accumulator (`EA <- A + B`).
   - If $Q_0 = 0$: do not add.
4. **Shift Right:** Perform logical right shift on combined register `EAQ` by 1 bit (`E -> A_{n-1}`, `A_0 -> Q_{n-1}`, `0 -> E`).
5. **Loop:** Decrement `SC`. Repeat steps 3–4 until `SC = 0`.
6. **Finish:** The $2n$-bit magnitude product sits in `AQ` with sign $S_{\text{res}}$.

## p-25ct1-q1 | CT-1 Aug 2025 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain Instruction Execution Cycle?
### A
Same as [p-25e-q2_2](#p-25e-q2_2) — see that answer.

## p-25ct1-q2 | CT-1 Aug 2025 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain RTL in Brief?
### A
Same as [p-25e-q2_3](#p-25e-q2_3) — see that answer.

## p-25ct1-q3 | CT-1 Aug 2025 | U5 | 5 marks | topics: t-mem-hier | sim:
### Q
Explain contiguous and non-contiguous memory allocation in operating systems with suitable examples.
### A
1. **Contiguous Memory Allocation:** Each process is assigned one continuous block of physical memory.
   - *Fixed / Variable Partitioning:* Simple base-limit hardware, fast access, but suffers from **external fragmentation** (free holes scattered between allocated blocks).
   - *Example:* Process P1 (100 KB) gets `0–99 KB`, P2 (200 KB) gets `100–299 KB`; if P1 exits, a 150 KB process cannot fit in the 100 KB gap.
2. **Non-Contiguous Memory Allocation:** A process's logical address space is split into pieces scattered across non-adjacent physical frames.
   - *Paging / Segmentation:* Divides process into fixed-size **pages** mapped to physical **frames** via a Page Table (and TLB), eliminating external fragmentation.
   - *Example:* Page 0 of P1 is placed in Frame 5, Page 1 in Frame 12, and Page 2 in Frame 2.

## p-25ct1-q4 | CT-1 Aug 2025 | U5 | 5 marks | topics: t-mem-hier | sim:
### Q
If main memory access time is $400\ \mu\text{s}$, TLB access time is $50\ \mu\text{s}$, considering TLB hit as 90%, what will be the Effective memory access time?
### A
**Given:**
- Main memory access time $t_m = 400\ \mu\text{s}$
- TLB access time $t_{TLB} = 50\ \mu\text{s}$
- TLB hit ratio $h = 90\% = 0.90$ (miss ratio $1 - h = 0.10$)

**Formula:**
- On TLB hit: $t_{hit} = t_{TLB} + t_m = 50 + 400 = 450\ \mu\text{s}$
- On TLB miss (1 access for page table + 1 for data): $t_{miss} = t_{TLB} + 2t_m = 50 + 800 = 850\ \mu\text{s}$

**Calculation:**
$$\text{EMAT} = h \cdot t_{hit} + (1 - h) \cdot t_{miss} = 0.90(450) + 0.10(850) = 405 + 85 = \boxed{490\ \mu\text{s}}$$

## p-24e-q1a | End-sem 2024-25 | U1 | 1 mark | topics: t-func-blocks | sim:
### Q
Which of the following is a functional block of a computer?
a) CPU  b) Memory  c) Input-output subsystems  d) All of the above
### A
A computer comprises CPU, Memory, and Input-Output subsystems.
Correct option: **d) All of the above**.

## p-24e-q1b | End-sem 2024-25 | U1 | 1 mark | topics: t-func-blocks | sim:
### Q
The part of the CPU responsible for coordinating and controlling all operations is the:
a) Arithmetic Unit  b) Memory Unit  c) Control Unit  d) Input Unit
### A
The **Control Unit (CU)** decodes instructions and generates timing/control signals coordinating all subsystems.
Correct option: **c) Control Unit**.

## p-24e-q1c | End-sem 2024-25 | U1 | 1 mark | topics: t-exec-rtl | sim:
### Q
The sequence of steps executed by a CPU to process an instruction is called the:
a) Instruction Set Architecture  b) Instruction Execution Cycle  c) Addressing Mode  d) Control Unit Operation
### A
Fetch–Decode–Execute steps form the **Instruction Execution Cycle**.
Correct option: **b) Instruction Execution Cycle**.

## p-24e-q1d | End-sem 2024-25 | U2 | 1 mark | topics: t-data-rep | sim: ieee754?x=-12.375&prec=32
### Q
In floating-point representation, which part determines the magnitude of the number?
a) Mantissa  b) Exponent  c) Sign bit  d) Overflow bit
### A
In $(-1)^S \times M \times 2^E$, the **Exponent** scales the order of magnitude (dynamic range) of the number.
Correct option: **b) Exponent**.

## p-24e-q1e | End-sem 2024-25 | U2 | 1 mark | topics: t-mult | sim: booth?m=7&q=-3&bits=4
### Q
Which of the following is used for integer multiplication in a computer?
a) Ripple Carry Adder  b) Booth Multiplier  c) Carry Look-Ahead Adder  d) Fixed Point Divider
### A
**Booth Multiplier** performs signed binary integer multiplication.
Correct option: **b) Booth Multiplier**.

## p-24e-q1f | End-sem 2024-25 | U2 | 1 mark | topics: t-add-sub | sim:
### Q
The ripple carry adder is:
a) Faster than the carry look-ahead adder  b) Slower than the carry look-ahead adder  c) Always used for subtraction  d) None of the above
### A
Because carries propagate sequentially ($O(n)$ delay), a ripple carry adder is **slower than the carry look-ahead adder** ($O(1)$ carry levels).
Correct option: **b) Slower than the carry look-ahead adder**.

## p-24e-q1g | End-sem 2024-25 | U3,U5 | 1 mark | topics: t-mem-sys | sim:
### Q
Which memory technology is commonly used for high-speed caches?
a) DRAM  b) SRAM  c) Flash memory  d) ROM
### A
**SRAM (Static RAM)** offers fast access ($1\text{–}10\text{ ns}$) without refresh overhead, making it standard for CPU caches.
Correct option: **b) SRAM**.

## p-24e-q1h | End-sem 2024-25 | U3 | 1 mark | topics: t-x86-cu | sim:
### Q
The design of the CPU control unit can be based on:
a) Hardwired control  b) Microprogrammed control  c) Both a and b  d) None of the above
### A
Control units are designed using either **hardwired** logic or **microprogrammed** control memory.
Correct option: **c) Both a and b**.

## p-24e-q1i | End-sem 2024-25 | U4 | 1 mark | topics: t-hazards | sim: pipeline?stages=4&n=5
### Q
Which of the following is a pipeline hazard?
a) Data hazard  b) Structural hazard  c) Control hazard  d) All of the above
### A
Structural, Data, and Control hazards are the three standard pipeline hazards.
Correct option: **d) All of the above**.

## p-24e-q1j | End-sem 2024-25 | U5 | 1 mark | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
In cache memory, mapping of main memory blocks to cache lines is managed using:
a) Replacement Algorithms  b) Mapping Functions  c) Write Policies  d) Memory Interleaving
### A
**Mapping Functions** (direct, associative, set-associative) define where main memory blocks map into cache lines.
Correct option: **b) Mapping Functions**.

## p-24e-q1_b | End-sem 2024-25 | U1 | 10 marks | topics: t-func-blocks | sim:
### Q
Distinguish between Computer Architecture and Computer Organization with appropriate?
### A
Same as [p-25e-q2_1](#p-25e-q2_1) — expand with detailed comparison points (ISA, instruction formats, addressing modes, register set vs. hardware datapath, bus organization, control unit implementation, and x86/RISC examples).

## p-24e-q1_b_or | End-sem 2024-25 | U1 | 10 marks | topics: t-exec-rtl | sim:
### Q
(OR) Describe the stages involved in the Instruction Execution Cycle.
### A
Same as [p-25e-q2_2](#p-25e-q2_2) — include the full Fetch, Decode, Indirect/Operand Fetch, Execute, and Interrupt cycles with RTL micro-operations (`MAR`, `MDR`, `PC`, `IR`, `AC`) and state diagram.

## p-24e-q2_b | End-sem 2024-25 | U2 | 10 marks | topics: t-mult | sim: booth?m=7&q=-3&bits=4
### Q
What is Booth's Multiplication Algorithm? Describe its working with an example.
### A
Same as [p-25e-q3_3](#p-25e-q3_3) — see the full flowchart, bit-pair decision rules, and complete worked trace.

## p-24e-q2_b_or | End-sem 2024-25 | U2 | 10 marks | topics: t-data-rep | sim:
### Q
(OR) What is signed number representation, and how does it differ from unsigned representation?
### A
**Unsigned representation** uses all $n$ bits for magnitude ($0$ to $2^n - 1$). **Signed representation** reserves the MSB for sign (`0` = $+$, `1` = $-$) using three schemes:
1. **Sign-Magnitude:** MSB = sign, remaining $n-1$ bits = magnitude. Range: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$; two zeros (`+0, -0`).
2. **1's Complement:** Invert all bits for negative numbers; same range; two zeros; needs end-around carry in addition.
3. **2's Complement:** 1's complement $+ 1$. Range: $-2^{n-1}$ to $+(2^{n-1}-1)$; unique zero; single adder circuit handles both addition and subtraction.

| Feature | Unsigned | Signed (2's Complement) |
|---|---|---|
| Bit meaning | All $n$ bits $= +$ magnitude | MSB has weight $-2^{n-1}$ |
| 4-bit range | $0$ to $15$ | $-8$ to $+7$ |
| Overflow detection | Carry out $C_n = 1$ | $V = C_n \oplus C_{n-1}$ |

## p-24e-q3_b | End-sem 2024-25 | U3 | 10 marks | topics: t-x86-cu | sim:
### Q
Explain the difference between hardwired and micro-programmed control unit designs.
### A
**Hardwired Control Unit:** Uses fixed combinational logic (decoders, ring counters, logic gates) to produce control signals directly from `IR` opcode and timing states.
**Microprogrammed Control Unit:** Stores control words (**microinstructions**) inside a **Control Memory (ROM)**; each machine instruction invokes a micro-routine via a Control Address Register (`CAR`).

| Point | Hardwired Control | Microprogrammed Control |
|---|---|---|
| Speed | Very fast | Slower (control memory access) |
| Flexibility | Rigid (requires rewiring) | Easy to modify/patch ROM |
| Cost & Complexity | Grows rapidly for complex ISAs | Structured, easy for large ISAs |
| Architecture fit | RISC processors | CISC processors |
| Instruction size/count | Small, uniform | Large, complex |

## p-24e-q3_b_or | End-sem 2024-25 | U3 | 10 marks | topics: t-io-dma | sim:
### Q
(OR) Explain the concept of Direct Memory Access in Brief?
### A
Same as [p-25e-q4_2](#p-25e-q4_2) — include DMA controller registers (Address Register, Word Count, Control), bus arbitration (`HOLD`/`HLDA`), and transfer modes (Burst, Cycle-Stealing, Transparent).

## p-24e-q4_b | End-sem 2024-25 | U4 | 10 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
Explain Non-Pipelined and Pipelined Computer Architectures with examples.
### A
Same as [p-25e-q5_1](#p-25e-q5_1) and [p-25e-q5_2](#p-25e-q5_2) — compare sequential vs overlapped execution, derive speedup $S = \frac{n\cdot k}{(k+n-1)}$, and show the 4-stage `IF-ID-EX-WB` timing diagram.

## p-24e-q4_b_or | End-sem 2024-25 | U4 | 10 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
(OR) A four-stage pipeline has stage delays of 150 ns, 120 ns, 160 ns, and 140 ns, respectively. Each stage is separated by a register with a delay of 5 ns. Assuming a constant clocking rate, calculate the total time required to process 1000 data items using the pipeline.
### A
Same as [p-25e-q5_3](#p-25e-q5_3) — $\tau = 165\text{ ns}$, $T = (4 + 1000 - 1)\times 165 = \boxed{165,495\text{ ns}}$.

## p-24e-q5_b | End-sem 2024-25 | U5 | 10 marks | topics: t-cache-map | sim: cache?map=set&lines=4&ways=2&refs=0,4,8,0
### Q
What is cache memory? Explain the concept of Set Associative mapping with an example.
### A
Same as [p-25e-q6_1](#p-25e-q6_1) and [p-25e-q6_2](#p-25e-q6_2) — define cache memory (hit/miss, locality) and show 2-way Set-Associative mapping (`[Tag | Set | Offset]`, set $= j \bmod S$) with a numerical block-mapping example.

## p-24e-q5_b_or | End-sem 2024-25 | U5 | 10 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
(OR) Consider a direct-mapped cache of size 16 KB with a block size of 256 bytes and a main memory size of 128 KB; find the number of bits in the tag and the tag directory size.
### A
Same as [p-25e-q6_3](#p-25e-q6_3) — Tag bits $= \boxed{3\text{ bits}}$, Tag directory size $= 64 \times 3 = \boxed{192\text{ bits}}$.

## p-24ct2-q1 | CT-2 2024 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
Explain Pipelining vs Non-Pipelining architecture with examples.
### A
Same as [p-25e-q5_1](#p-25e-q5_1) and [p-25e-q5_2](#p-25e-q5_2) — see those answers.

## p-24ct2-q2 | CT-2 2024 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
What is Cache memory? Explain Direct mapping and Associative mapping?
### A
Same as [p-25e-q6_1](#p-25e-q6_1) and [p-25e-q6_2](#p-25e-q6_2) — see those answers.

## p-24ct2-q3 | CT-2 2024 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=set&lines=4&ways=2&refs=0,4,8,0
### Q
Explain Set Associative mapping With Example?
### A
Same as [p-25e-q6_2](#p-25e-q6_2) — see that answer.

## p-24ct2-q4 | CT-2 2024 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=direct&lines=4&ways=2&refs=0,4,8,0
### Q
Consider a direct mapped cache of size 32 KB with block size 32 bytes. The CPU generates 32 bit addresses. Find the number of bits needed for cache indexing and the number of tag bits.
### A
**Given:**
- Physical address $= 32\text{ bits}$
- Cache size $= 32\text{ KB} = 2^{15}\text{ bytes}$
- Block size $= 32\text{ bytes} = 2^5\text{ bytes}$

**Step 1 — Block Offset Bits:**
$$\text{Offset} = \log_2(32) = 5\text{ bits}$$

**Step 2 — Cache Index (Line) Bits:**
$$\text{Number of lines} = \frac{32\text{ KB}}{32\text{ B}} = \frac{2^{15}}{2^5} = 2^{10} = 1024\text{ lines} \implies \text{Cache index} = \boxed{10\text{ bits}}$$

**Step 3 — Tag Bits:**
$$\text{Tag bits} = 32 - 10 - 5 = \boxed{17\text{ bits}}$$

## p-24ct1-q1 | CT-1 Sep 2024 | U1 | 5 marks | topics: t-func-blocks | sim:
### Q
Differences between Computer Architecture and Computer Organization?
### A
Same as [p-25e-q2_1](#p-25e-q2_1) — see that answer.

## p-24ct1-q2 | CT-1 Sep 2024 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain Instruction Execution Cycle?
### A
Same as [p-25e-q2_2](#p-25e-q2_2) — see that answer.

## p-24ct1-q3 | CT-1 Sep 2024 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain RTL in Brief?
### A
Same as [p-25e-q2_3](#p-25e-q2_3) — see that answer.

## p-24ct1-q4 | CT-1 Sep 2024 | U2 | 5 marks | topics: t-data-rep | sim: ieee754?x=-12.375&prec=32
### Q
Explain fixed point & floating-point number system?
### A
Same as [p-25ct2-q1](#p-25ct2-q1) — see that answer.

## p-24ct1-q5 | CT-1 Sep 2024 | U2 | 5 marks | topics: t-add-sub | sim:
### Q
Draw and Explain flow diagram of integer addition and subtraction?
### A
Same as [p-25ct2-q2](#p-25ct2-q2) — see that answer.

## p-23e-qa1 | End-sem 2023-24 | U1 | 2 marks | topics: t-exec-rtl | sim:
### Q
Discuss the basic component of register transfer logic?
### A
The four basic components of Register Transfer Logic (RTL) are: (1) **Registers** (storage flip-flops like `R1`, `PC`), (2) **Data paths / Bus** (wires and MUXes connecting registers), (3) **Control signals** (Boolean conditions $P$ gating transfers), and (4) **Micro-operation circuits** (ALU/shifters executing `<-` operations).

## p-23e-qa2 | End-sem 2023-24 | U2 | 2 marks | topics: t-data-rep | sim: ieee754?x=-12.375&prec=32
### Q
Explain fixed- and floating-point representations?
### A
Same as [p-25ct2-q1](#p-25ct2-q1) — fixed-point places the binary point at a constant position (fast, small range), whereas floating-point uses Sign, Exponent, and Mantissa ($(-1)^S \times 1.M \times 2^{E-\text{Bias}}$) for wide dynamic range.

## p-23e-qa3 | End-sem 2023-24 | U3 | 2 marks | topics: t-x86-cu | sim:
### Q
Write down the difference between hardwired and micro-programmed control Unit?
### A
Hardwired CU uses fixed hardware gates (fast, rigid, RISC); Microprogrammed CU reads control words from a ROM Control Memory (slower, flexible, CISC).

## p-23e-qa4 | End-sem 2023-24 | U4 | 2 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
Explain throughput and speedup?
### A
- **Throughput:** Tasks completed per unit time; for a $k$-stage pipeline with clock $\tau$, $\text{Throughput} = \frac{n}{(k+n-1)\tau} \to \frac{1}{\tau}$.
- **Speedup:** Ratio of non-pipelined to pipelined execution time: $S = \frac{n \cdot t_{\text{non}}}{(k+n-1)\tau} \xrightarrow{n\to\infty} k$ (ideal).

## p-23e-qa5 | End-sem 2023-24 | U5 | 2 marks | topics: t-mem-hier | sim:
### Q
Explain Memory interleaving?
### A
**Memory interleaving** divides main memory into $m$ independent banks ($2^k$ modules) so consecutive addresses sit in different banks (low-order bits select the bank), enabling concurrent/pipelined multi-word access and higher memory bandwidth.

## p-23e-qb1_1 | End-sem 2023-24 | U1 | 5 marks | topics: t-func-blocks | sim:
### Q
Difference between Computer architecture and computer organization?
### A
Same as [p-25e-q2_1](#p-25e-q2_1) — see that answer.

## p-23e-qb1_2 | End-sem 2023-24 | U1 | 5 marks | topics: t-addr-modes | sim:
### Q
Write down the difference between RISC and CISC computer.?
### A
| Point | RISC | CISC |
|---|---|---|
| Instruction set | Small, simple, fixed-length | Large, complex, variable-length |
| Memory access | Load/Store only (`LOAD`, `STORE`) | Many instructions can access memory |
| Addressing modes | Few (3–5) | Many (10+) |
| Control unit | Hardwired (single-cycle target) | Microprogrammed |
| Registers | Many general-purpose registers | Fewer registers |
| Examples | ARM, MIPS, RISC-V | Intel x86, VAX |

## p-23e-qb1_3 | End-sem 2023-24 | U1 | 5 marks | topics: t-exec-rtl | sim:
### Q
Explain Instruction Execution Cycle?
### A
Same as [p-25e-q2_2](#p-25e-q2_2) — see that answer.

## p-23e-qb2_1 | End-sem 2023-24 | U2 | 5 marks | topics: t-add-sub | sim:
### Q
Explain the addition and subtraction of integers with examples.?
### A
Same as [p-25e-q3_1](#p-25e-q3_1) — see that answer.

## p-23e-qb2_2 | End-sem 2023-24 | U2 | 5 marks | topics: t-div-fp | sim: divide?kind=restoring&q=11&m=3&bits=4
### Q
Draw and explain the flow chart of Division Algorithm of two binary numbers.?
### A
Same as [p-25e-q3_2](#p-25e-q3_2) — see that answer.

## p-23e-qb2_3 | End-sem 2023-24 | U2 | 5 marks | topics: t-mult | sim: booth?m=7&q=-3&bits=4
### Q
Draw and explain the flow chart of Booth algorithm.?
### A
Same as [p-25e-q3_3](#p-25e-q3_3) — see that answer.

## p-23e-qb3_1 | End-sem 2023-24 | U3 | 5 marks | topics: t-io-dma | sim:
### Q
Explain Direct Memory Access?
### A
Same as [p-25e-q4_2](#p-25e-q4_2) — see that answer.

## p-23e-qb3_2 | End-sem 2023-24 | U3 | 5 marks | topics: t-io-dma | sim:
### Q
Explain Peripheral devices and their characteristics?
### A
**Peripheral devices** are external I/O hardware attached to the computer (input: keyboard, mouse, scanner; output: monitor, printer; storage: HDD, SSD).
**Key Characteristics:**
1. **Data Transfer Rate:** Varies widely (bytes/sec for keyboards to GB/sec for NVMe SSDs).
2. **Operation Mode:** Electromechanical/optical vs. purely electronic CPU.
3. **Data Unit:** Character-oriented (serial UART/keyboard) vs. block-oriented (disks).
4. **Error Handling & Buffering:** Requires device controllers/interfaces (`SCSI`, `USB`) for synchronization and status checks.

## p-23e-qb3_3 | End-sem 2023-24 | U3 | 5 marks | topics: t-io-dma | sim:
### Q
What are the data transfer techniques in computer architecture? Explain in brief?
### A
The three standard I/O data transfer techniques are:
1. **Programmed I/O (Polling):** CPU executes a loop continuously testing the device's `READY` status flag and transfers each word manually. Wastes CPU time.
2. **Interrupt-Driven I/O:** CPU performs useful work; when ready, the I/O device asserts an interrupt request (`INTR`), and the CPU executes an Interrupt Service Routine (ISR) to transfer data.
3. **Direct Memory Access (DMA):** A DMA controller acquires the bus (`HOLD`/`HLDA`) and transfers bulk blocks directly between I/O and RAM, interrupting CPU only when finished.

## p-23e-qb4_1 | End-sem 2023-24 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
Define Pipelining and state the basic objective of pipelining.
### A
**Pipelining** is an implementation technique where instruction execution is split into multiple sequential hardware stages so that several instructions overlap in execution simultaneously.
**Basic Objectives:**
1. Maximize **instruction throughput** (approaching 1 instruction per clock cycle).
2. Achieve up to $k\times$ **speedup** over non-pipelined execution for $k$ stages.
3. Keep all CPU functional subunits continuously utilized.

## p-23e-qb4_2 | End-sem 2023-24 | U4 | 5 marks | topics: t-hazards | sim: pipeline?stages=4&n=5
### Q
Explain the Data Hazard problem in pipelining.
### A
A **Data Hazard** occurs when a pipelined instruction needs an operand produced by an earlier instruction still in the pipeline, risking reading stale register data.

**Three Types:**
1. **RAW (Read After Write — True Dependency):** `I1: ADD R1, R2, R3` then `I2: SUB R4, R1, R5` (`I2` reads `R1` before `I1` writes it in `WB`).
2. **WAR (Write After Read — Anti-dependency):** `I2` writes a register before `I1` reads it (in out-of-order execution).
3. **WAW (Write After Write — Output dependency):** Two instructions write to the same register out of order.

**Solutions:** **Operand Forwarding (Bypassing)** from `EX/MEM` or `MEM/WB` latches, **Hardware Stalling** (NOP bubbles), and **Register Renaming** (for WAR/WAW).

## p-23e-qb4_3 | End-sem 2023-24 | U4 | 5 marks | topics: t-pipelining | sim: pipeline?stages=4&n=5
### Q
Distinguish between Non-Pipelined and Pipelined system.
### A
Same as [p-25e-q5_1](#p-25e-q5_1) — see that answer.

## p-23e-qb5_1 | End-sem 2023-24 | U5 | 5 marks | topics: t-mem-hier | sim:
### Q
What are the types of memory in the hierarchy of memory organization?
### A
From top (fastest) to bottom (largest):
1. **CPU Registers:** Built into CPU (`< 1 ns`, bytes, flip-flops).
2. **Cache Memory (L1/L2/L3):** On-chip SRAM (`1–10 ns`, KB–MB).
3. **Main Memory (RAM):** Off-chip DRAM (`30–60 ns`, GB).
4. **Secondary Storage:** Non-volatile SSD / Magnetic HDD (`ms`, TB).
5. **Tertiary / Offline Storage:** Optical discs, magnetic tape.

## p-23e-qb5_2 | End-sem 2023-24 | U5 | 5 marks | topics: t-cache-map | sim: cache?map=set&lines=4&ways=2&refs=0,4,8,0
### Q
Explain types of mapping in cache memory?
### A
Same as [p-25e-q6_1](#p-25e-q6_1) and [p-25e-q6_2](#p-25e-q6_2) — summarize Direct (`[Tag | Line | Offset]`), Fully Associative (`[Tag | Offset]`), and $k$-Way Set-Associative (`[Tag | Set | Offset]`) mapping with trade-offs.

## p-23e-qb5_3 | End-sem 2023-24 | U5 | 5 marks | topics: t-mem-hier,t-cache-map | sim:
### Q
State the main reasons why the size of cache memory provided in a system is much smaller than that of main memory.
### A
1. **High Cost per Bit:** Cache uses 6-transistor **SRAM**, which is far more expensive per bit than 1T+1C **DRAM**.
2. **Chip Die Area & Power:** L1/L2 caches reside on the CPU die where silicon area and static leakage power are tightly constrained.
3. **Access Speed:** Larger memory arrays require bigger address decoders and longer bitlines, increasing propagation delay and defeating cache's single-cycle speed goal.
4. **Locality of Reference:** Because programs exhibit high temporal and spatial locality, a small cache achieves $> 95\%$ hit rate without needing huge capacity.

## p-23ct1-q1 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-func-blocks | sim:
### Q
Differences between Computer Architecture and Computer Organization?
### A
Same as [p-25e-q2_1](#p-25e-q2_1) — see that answer.

## p-23ct1-q2 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-addr-modes | sim:
### Q
Define Addressing modes?
### A
**Addressing modes** specify how the CPU computes the **Effective Address (EA)** of an instruction's operand from the instruction's address field. Common modes:
- **Immediate:** Operand is inside the instruction (`ADD #10`).
- **Direct:** $EA = A$.
- **Indirect:** $EA = M[A]$.
- **Register / Register Indirect:** Operand in $R$, or $EA = [R]$.
- **Indexed:** $EA = A + [R_{\text{idx}}]$ (arrays).
- **PC-Relative:** $EA = \text{PC} + A$ (branches).

## p-23ct1-q3 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-exec-rtl | sim:
### Q
Explain Instruction Execution Cycle?
### A
Same as [p-25e-q2_2](#p-25e-q2_2) — see that answer.

## p-23ct1-q4 | CT-1 Nov 2023 | U1 | 3 marks | topics: t-exec-rtl | sim:
### Q
Explain RTL in Brief?
### A
Same as [p-25e-q2_3](#p-25e-q2_3) — see that answer.

# Frequency
| Topic | Times asked | Papers |
|---|---|---|
| t-cache-map | 12 | End-sem 2025-26, End-sem 2024-25, CT-2 2024, End-sem 2023-24 |
| t-exec-rtl | 12 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, CT-1 Sep 2024, End-sem 2023-24, CT-1 Nov 2023 |
| t-pipelining | 9 | End-sem 2025-26, End-sem 2024-25, CT-2 2024, End-sem 2023-24 |
| t-func-blocks | 8 | End-sem 2025-26, End-sem 2024-25, CT-1 Sep 2024, End-sem 2023-24, CT-1 Nov 2023 |
| t-data-rep | 6 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-1 Sep 2024, End-sem 2023-24 |
| t-io-dma | 6 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-mem-hier | 6 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2023-24 |
| t-mult | 6 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, End-sem 2023-24 |
| t-add-sub | 5 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-1 Sep 2024, End-sem 2023-24 |
| t-hazards | 3 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-x86-cu | 3 | End-sem 2024-25, End-sem 2023-24 |
| t-addr-modes | 2 | End-sem 2023-24, CT-1 Nov 2023 |
| t-div-fp | 2 | End-sem 2025-26, End-sem 2023-24 |
| t-mem-sys | 1 | End-sem 2024-25 |
| t-priv-int | 1 | End-sem 2025-26 |
| t-cache-pol | 0 | — |
| t-parallel | 0 | — |
