# Cards
- What are the four primary functional blocks of a computer? :: **Input Unit**, **Memory Unit**, **CPU** (ALU + Registers + Control Unit), and **Output Unit**.
- How does Computer Architecture differ from Computer Organization? :: **Architecture** is programmer-visible attributes (ISA, addressing modes); **Organization** is hardware implementation (buses, adders, control signals).
- List the four stages of the Instruction Execution Cycle. :: **Fetch** $\to$ **Decode** $\to$ **Operand Fetch** $\to$ **Execute** (plus Interrupt check).
- Write the three RTL statements for Instruction Fetch. :: $T_0: \text{MAR} \leftarrow \text{PC}$; $T_1: \text{MDR} \leftarrow M[\text{MAR}],\; \text{PC} \leftarrow \text{PC}+1$; $T_2: \text{IR} \leftarrow \text{MDR}$.
- What does the RTL notation `P: R2 <- R1` mean? :: Transfer contents of `R1` into `R2` on the clock edge **if and only if** control signal $P = 1$.
- How many memory reads are needed for Immediate, Direct, and Indirect addressing? :: Immediate: **0** extra reads; Direct: **1** read ($EA=A$); Indirect: **2** reads ($EA=M[A]$).
- What is the Effective Address formula for Indexed and PC-Relative addressing? :: Indexed: $EA = A + [R_{\text{idx}}]$; PC-Relative: $EA = \text{PC} + A$.
- Compare the 2's complement range vs 1's complement range for $n$ bits. :: 2's comp: $-2^{n-1}$ to $+(2^{n-1}-1)$ (unique zero); 1's comp: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ (two zeros).
- State the IEEE 754 Single Precision (32-bit) bit fields and bias. :: **1** Sign bit, **8** Exponent bits ($\text{Bias}=127$), **23** Mantissa bits.
- State the IEEE 754 Double Precision (64-bit) bit fields and bias. :: **1** Sign bit, **11** Exponent bits ($\text{Bias}=1023$), **52** Mantissa bits.
- In IEEE 754 floating-point, which field determines the magnitude (scale) vs precision? :: **Exponent** determines scale/magnitude; **Mantissa** determines precision.
- How is overflow detected in 2's complement addition/subtraction? :: $V = C_n \oplus C_{n-1}$ (carry into MSB XOR carry out of MSB).
- Why is a Carry Look-Ahead Adder faster than a Ripple Carry Adder? :: CLA computes carries in parallel using $G_i = A_i B_i$ and $P_i = A_i \oplus B_i$ in $O(1)$ gate levels instead of $O(n)$ ripple delay.
- State Booth's Algorithm decision rules for bit pair $(Q_0, Q_{-1})$. :: `10` $\to A \leftarrow A - M$; `01` $\to A \leftarrow A + M$; `00` or `11` $\to$ Shift only; always followed by **Arithmetic Right Shift** of `A,Q,Q_{-1}`.
- What happens in Restoring Division when $A - M < 0$? :: Set quotient bit $Q_0 = 0$ and **restore** $A \leftarrow A + M$.
- What happens at the very end of Non-Restoring Division if final $A < 0$? :: Perform one final correction step $A \leftarrow A + M$ (remainder is in `A`, quotient in `Q`).
- How does the x86 8086 compute a 20-bit physical address from Segment and Offset? :: $\text{Physical Address} = (\text{Segment} \times 16) + \text{Offset}$.
- Contrast Hardwired vs Microprogrammed Control Unit speed and flexibility. :: **Hardwired**: faster, rigid, RISC; **Microprogrammed**: slower (ROM lookup), easy to update, CISC.
- Why does DRAM require periodic refreshing while SRAM does not? :: DRAM stores bits as charge on a leaking **capacitor** (1T+1C), whereas SRAM uses a static **6-transistor flip-flop**.
- List the four functions of an I/O device interface. :: Address decoding, data buffering/speed matching, format conversion, and status/control handshaking.
- Compare Programmed I/O, Interrupt-Driven I/O, and DMA. :: Programmed: CPU polls busy flag; Interrupt: peripheral signals `INTR`; DMA: controller transfers blocks directly to/from RAM (`HOLD`/`HLDA`).
- What are the two common DMA transfer modes? :: **Burst mode** (transfers full block at once) and **Cycle-stealing mode** (steals one bus cycle per word).
- Differentiate between Privileged and Non-Privileged instructions. :: **Privileged** run only in Kernel mode (`HLT`, I/O, `PSW` control); **Non-privileged** run in User mode (ALU, branches).
- How do interrupts drive process state transitions? :: Blocking syscall moves Running $\to$ Blocked; I/O interrupt moves Blocked $\to$ Ready; Timer interrupt moves Running $\to$ Ready.
- Write the total execution time formula for a $k$-stage pipeline processing $n$ tasks with clock $\tau$. :: $T_{\text{pipe}} = (k + n - 1)\,\tau$, where $\tau = \max(t_i) + t_{\text{latch}}$.
- What is the ideal speedup and ideal throughput of a $k$-stage pipeline? :: Ideal Speedup $\to k$ (as $n \to \infty$); Ideal Throughput $\to 1/\tau$ (1 instruction per clock cycle).
- Name the three types of pipeline hazards. :: **Structural** (resource conflict), **Data** (RAW/WAR/WAW dependency), and **Control** (branch/jump uncertainty).
- What is the primary hardware fix for a RAW data hazard? :: **Operand Forwarding (Bypassing)** from `EX/MEM` or `MEM/WB` pipeline registers directly to ALU inputs.
- List the four categories of Flynn's classification. :: **SISD**, **SIMD**, **MISD**, and **MIMD**.
- What is Cache Coherency and name a standard protocol for it. :: Keeping shared memory copies consistent across multiple private CPU caches, e.g., using the **MESI** snooping protocol.
- What is Memory Interleaving? :: Splitting RAM into $2^k$ independent banks accessed via low-order address bits for concurrent multi-word transfers.
- Write the Effective Memory Access Time (EMAT) formula with a TLB. :: $\text{EMAT} = h(t_{TLB} + t_m) + (1-h)(t_{TLB} + 2t_m) = t_{TLB} + (2-h)t_m$.
- Why is Cache memory kept much smaller than Main memory? :: High SRAM cost/bit, tight CPU die area/power limits, fast single-cycle decode speed, and locality of reference.
- Write the address bit splits for Direct, Associative, and Set-Associative cache mapping. :: Direct: `[Tag | Line | Offset]`; Associative: `[Tag | Offset]`; Set-Associative: `[Tag | Set | Offset]`.
- How do you calculate Cache Tag Directory Size? :: $\text{Tag Directory Size} = (\text{Total Cache Lines}) \times (\text{Tag Bits per Line})$.
- What happens if cache block size is increased too much (for a fixed cache size)? :: Fewer total cache lines remain, increasing **conflict misses** and **miss penalty**.
- Which cache replacement algorithm evicts the block untouched for the longest time? :: **LRU (Least Recently Used)**.
- Write the cache write policies: Write-Through vs Write-Back. :: **Write-Through** updates cache + RAM immediately; **Write-Back** updates cache only and sets a **Dirty bit** until eviction.
- What is the difference between a Cache Hit and a Cache Miss? :: **Cache Hit** finds the block in cache; **Cache Miss** must fetch the block from slower main memory.
- What are the two types of Locality of Reference? :: **Temporal locality** (recently accessed items are reused soon) and **Spatial locality** (nearby addresses are accessed soon).
- What is a Carry-Save Multiplier? :: A fast multiplier that keeps carry and sum bits separate across partial-product adder rows, propagating carries only at the final stage.
- Name two standard I/O interface buses in the syllabus and their nature. :: **SCSI** (high-speed storage peripheral bus) and **USB** (hot-pluggable serial differential bus for up to 127 devices).
- What is the difference between a software interrupt and a hardware interrupt? :: **Hardware interrupt** is asynchronous from an external device; **software interrupt** (`SYSCALL`/`INT`) is triggered synchronously by an instruction.

# Cheat
## 1. Unit 1 — Blocks, Execution Cycle, RTL & ISA
- **Fetch RTL:** $T_0: \text{MAR}\leftarrow \text{PC}$ ; $T_1: \text{MDR}\leftarrow M[\text{MAR}], \text{PC}\leftarrow \text{PC}+1$ ; $T_2: \text{IR}\leftarrow \text{MDR}$.
- **Addressing Modes:** Immediate ($A$); Direct ($M[A]$); Indirect ($M[M[A]]$); Indexed ($M[A+R_{idx}]$); Relative ($M[\text{PC}+A]$).
- **RISC vs CISC:** RISC = fixed 32-bit, Load/Store, hardwired, many regs; CISC = variable length, memory ops, microprogrammed.

## 2. Unit 2 — Data Rep & Computer Arithmetic
- **IEEE 754:** 32-bit = `1 S | 8 E (bias 127) | 23 M`; 64-bit = `1 S | 11 E (bias 1023) | 52 M`. Value $= (-1)^S (1.M) 2^{E-\text{Bias}}$.
- **2's Comp Sub:** $A - B = A + B' + 1$. Overflow $V = C_n \oplus C_{n-1}$.
- **Booth ($Q_0, Q_{-1}$):** `10 -> A-M`, `01 -> A+M`, `00/11 -> shift only`, then **ASR** `A,Q,Q_{-1}` ($n$ steps).
- **Division:** Restoring: shift left `AQ`, `A<-A-M`, if $A<0$: `Q0=0, A<-A+M` else `Q0=1`. Non-Restoring: no immediate restore; final fix `A<-A+M` if $A<0$.

## 3. Unit 3 — Control Unit, I/O & Interrupts
- **x86 Address:** $\text{PA} = \text{Segment}\times 16 + \text{Offset}$.
- **CU:** Hardwired (fast, rigid, RISC) vs Microprogrammed (Control Memory ROM, flexible, CISC).
- **I/O:** Programmed (polling), Interrupt (`INTR`), DMA (`HOLD`/`HLDA`, Burst & Cycle-Stealing). Interfaces: SCSI, USB.
- **Privileged:** Kernel-only (`HLT`, I/O, `PSW`); user attempt $\to$ trap.

## 4. Unit 4 — Pipelining & Parallelism
- **Pipeline Math:** $\tau = \max(t_i) + t_{\text{latch}}$; $T_{\text{pipe}} = (k + n - 1)\tau$; Speedup $S = \frac{n \cdot t_{\text{non}}}{(k+n-1)\tau} \to k$.
- **Hazards:** Structural (add ports/split cache) | Data RAW (forwarding, stalls) | Control (branch prediction).
- **Flynn:** SISD, SIMD, MISD, MIMD. **Coherency:** MESI snooping (Modified, Exclusive, Shared, Invalid).

## 5. Unit 5 — Memory Hierarchy & Cache
- **TLB EMAT:** $\text{EMAT} = h(t_{TLB}+t_m) + (1-h)(t_{TLB}+2t_m) = t_{TLB} + (2-h)t_m$.
- **Cache Bits ($N$-bit addr, block $2^b$, $2^L$ lines, $k$-way, $S=2^L/k=2^s$ sets):**
  - Direct: `Offset = b`, `Line = L`, `Tag = N - L - b`.
  - Associative: `Offset = b`, `Tag = N - b`.
  - $k$-Way Set-Assoc: `Offset = b`, `Set = s = L - log2(k)`, `Tag = N - s - b`.
  - **Tag Directory Size** $= \text{Total Lines} \times \text{Tag Bits}$.
- **Policies:** Replacement = LRU, FIFO, Random; Write = Write-Through vs Write-Back (Dirty bit).

# Quiz
## Which part of the CPU coordinates and controls all computer operations?
- [ ] Arithmetic Logic Unit
- [ ] Memory Unit
- [x] Control Unit
- [ ] Input Unit
> The Control Unit fetches/decodes instructions and generates timing and control signals for all units.

## In the Instruction Execution Cycle, which register holds the address of the next instruction to fetch?
- [ ] `IR`
- [x] `PC`
- [ ] `MDR`
- [ ] `AC`
> The Program Counter (`PC`) holds the address of the next instruction and increments after fetch.

## Which addressing mode requires zero extra memory accesses to read its operand after instruction fetch?
- [ ] Direct
- [ ] Indirect
- [x] Immediate
- [ ] Indexed
> Immediate addressing embeds the operand value directly inside the instruction word itself.

## In IEEE 754 single-precision (32-bit) floating-point representation, what is the exponent bias?
- [ ] 63
- [x] 127
- [ ] 128
- [ ] 1023
> Single precision uses an 8-bit biased exponent with bias $2^{7}-1 = 127$ (double precision uses $1023$).

## In floating-point representation, which part determines the scale/magnitude of the number?
- [ ] Mantissa
- [x] Exponent
- [ ] Sign bit
- [ ] Parity bit
> The exponent $E$ scales the value by $2^E$, setting the order of magnitude and dynamic range.

## What is the range of an $n$-bit signed integer in 2's complement representation?
- [ ] $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$
- [x] $-2^{n-1}$ to $+(2^{n-1}-1)$
- [ ] $0$ to $2^n - 1$
- [ ] $-2^n$ to $+2^n$
> Having only one representation for zero frees `100...0` to represent $-2^{n-1}$.

## In Booth's multiplication algorithm, when $(Q_0, Q_{-1}) = (1, 0)$, what arithmetic operation is performed before shifting?
- [ ] $A \leftarrow A + M$
- [x] $A \leftarrow A - M$
- [ ] $A \leftarrow A + 1$
- [ ] No arithmetic operation
> Bit transition `10` marks the start of a string of 1s, requiring subtraction $A \leftarrow A - M$ followed by ASR.

## Compared to a Carry Look-Ahead Adder (CLA), a Ripple Carry Adder (RCA) is:
- [ ] Faster
- [x] Slower
- [ ] Equal in propagation delay
- [ ] Used only for floating-point
> RCA incurs $O(n)$ sequential carry propagation delay, whereas CLA evaluates carries in $O(1)$ gate levels.

## In Non-Restoring Division, if the accumulator $A$ is negative after the final step, what must be done?
- [ ] Subtract $M$ from $A$
- [x] Add $M$ to $A$ once (`A <- A + M`)
- [ ] Shift $Q$ right by 1 bit
- [ ] Flip all bits of $Q$
> A single restoration `A <- A + M` at the end corrects a negative final remainder.

## Which control unit design stores control signals as microinstructions in a Control Memory (ROM)?
- [ ] Hardwired Control Unit
- [x] Microprogrammed Control Unit
- [ ] Direct Memory Access
- [ ] Ripple Counter
> Microprogrammed control fetches control words from a Control Memory (ROM), easing complex CISC designs.

## Which I/O transfer technique transfers large blocks directly between peripheral and RAM without per-word CPU intervention?
- [ ] Programmed I/O
- [ ] Interrupt-Driven I/O
- [x] Direct Memory Access (DMA)
- [ ] Polling
> DMA takes bus mastership (`HOLD`/`HLDA`) and streams blocks directly between I/O and RAM.

## Executing a privileged instruction (such as `HLT`) while the CPU is in User mode results in:
- [ ] Normal execution
- [x] A hardware protection trap/exception
- [ ] Silent no-op
- [ ] Cache flush
> Privileged instructions are restricted to Kernel mode; user-mode execution triggers an OS trap.

## A 4-stage pipeline has stage delays 150, 120, 160, 140 ns and register delay 5 ns. What is the pipeline clock period $\tau$?
- [ ] 140 ns
- [ ] 160 ns
- [x] 165 ns
- [ ] 575 ns
> $\tau = \max(150, 120, 160, 140) + 5 = 160 + 5 = 165\text{ ns}$.

## Using the same 4-stage pipeline ($\tau = 165\text{ ns}$), what is the total time to process 1000 items?
- [ ] 165,000 ns
- [x] 165,495 ns
- [ ] 160,000 ns
- [ ] 575,000 ns
> $T = (k + n - 1)\tau = (4 + 1000 - 1) \times 165 = 1003 \times 165 = 165,495\text{ ns}$.

## Which pipeline hazard occurs when an instruction needs a register value not yet written by an earlier instruction?
- [ ] Structural hazard
- [x] Data hazard
- [ ] Control hazard
- [ ] Cache miss
> Read-After-Write (RAW) operand dependency is a Data hazard, mitigated by operand forwarding.

## Which Flynn's taxonomy class describes modern multi-core processors?
- [ ] SISD
- [ ] SIMD
- [ ] MISD
- [x] MIMD
> Multi-core CPUs execute multiple independent instruction streams on multiple data streams simultaneously.

## What is the Effective Memory Access Time if $t_m = 400\ \mu\text{s}$, $t_{TLB} = 50\ \mu\text{s}$, and TLB hit ratio is 90%?
- [ ] $450\ \mu\text{s}$
- [x] $490\ \mu\text{s}$
- [ ] $500\ \mu\text{s}$
- [ ] $850\ \mu\text{s}$
> $\text{EMAT} = 0.9(50+400) + 0.1(50+800) = 405 + 85 = 490\ \mu\text{s}$.

## Which memory technology is used to build high-speed CPU caches?
- [ ] DRAM
- [x] SRAM
- [ ] EEPROM
- [ ] Magnetic Disk
> SRAM uses 6T latches for nanosecond access without refresh cycles.

## In a Direct-Mapped cache of 16 KB, block size 256 B, and main memory 128 KB, how many bits are in the Tag?
- [x] 3 bits
- [ ] 6 bits
- [ ] 8 bits
- [ ] 17 bits
> Address $= 17$ bits; Offset $= 8$ bits; Lines $= 16\text{ KB}/256\text{ B} = 64 \implies$ Index $= 6$ bits; Tag $= 17 - 6 - 8 = 3$ bits.

## For the same cache (64 lines, 3-bit tag), what is the Tag Directory size?
- [ ] 64 bits
- [x] 192 bits
- [ ] 256 bits
- [ ] 512 bits
> $\text{Tag Directory} = \text{Lines} \times \text{Tag bits} = 64 \times 3 = 192\text{ bits}$.

## A direct-mapped cache is 32 KB with 32 B blocks and 32-bit CPU addresses. How many bits are needed for cache indexing and tag?
- [ ] 5 index, 22 tag
- [x] 10 index, 17 tag
- [ ] 15 index, 12 tag
- [ ] 10 index, 22 tag
> Lines $= 32\text{ KB}/32\text{ B} = 1024 = 2^{10} \implies$ Index $= 10$ bits; Offset $= 5$ bits; Tag $= 32 - 10 - 5 = 17$ bits.

## Which cache mapping function requires NO line/set index bits in the address?
- [ ] Direct mapping
- [x] Fully Associative mapping
- [ ] 2-way Set-Associative mapping
- [ ] 4-way Set-Associative mapping
> Fully associative caches split the address into only `[ Tag | Block Offset ]` because any block can go anywhere.

## Which cache write policy uses a "Dirty bit" and delays writing to main memory until eviction?
- [ ] Write-Through
- [x] Write-Back
- [ ] Write-Once
- [ ] No-Write-Allocate
> Write-Back modifies only the cache line (`Dirty = 1`) and writes back to RAM only when that line is replaced.

## Which replacement algorithm evicts the cache line that has gone unused for the longest duration?
- [ ] FIFO
- [x] LRU
- [ ] Random
- [ ] MRU
> Least Recently Used (LRU) exploits temporal locality by replacing the stalest line.

# Diffs
## Computer Architecture vs Computer Organization
| Point | Computer Architecture | Computer Organization |
|---|---|---|
| Meaning | Programmer-visible system attributes (ISA) | Hardware units and interconnections |
| Concern | *What* the computer does | *How* the computer implements it |
| Examples | Instruction set, registers, addressing modes | Adders, control signals, cache/bus width |
| Change frequency | Stable across processor families | Evolves every hardware generation |

## RISC vs CISC Architecture
| Point | RISC | CISC |
|---|---|---|
| Instructions | Simple, fixed-length (32-bit) | Complex, variable-length |
| Memory access | Load/Store instructions only | Memory operands in many instructions |
| Control Unit | Hardwired (fast, single-cycle) | Microprogrammed (ROM-based) |
| Addressing modes | Few (3–5) | Many (10+) |
| Register count | Large general-purpose register file | Fewer registers |
| Examples | MIPS, ARM, RISC-V | Intel x86, VAX |

## Fixed-Point vs Floating-Point Representation
| Point | Fixed-Point | Floating-Point (IEEE 754) |
|---|---|---|
| Radix point | Fixed at a constant bit position | Floating (scaled by $2^E$) |
| Dynamic range | Narrow | Very wide (tiny to huge values) |
| Hardware cost & speed | Simple, very fast | Complex FPU, higher latency |
| Precision | Uniform absolute spacing | Uniform relative precision |

## Hardwired vs Microprogrammed Control Unit
| Point | Hardwired Control | Microprogrammed Control |
|---|---|---|
| Implementation | Combinational gates, decoders, FSM | Control Memory (ROM) + sequencer |
| Speed | Faster (gate propagation only) | Slower (control store fetch per step) |
| Modification | Requires hardware redesign | Easily updated via firmware/ROM |
| Best suited for | Simple instruction sets (RISC) | Complex instruction sets (CISC) |

## Programmed I/O vs Interrupt-Driven I/O vs DMA
| Point | Programmed I/O | Interrupt-Driven I/O | DMA |
|---|---|---|---|
| Data transfer control | CPU (busy polling loop) | CPU (inside ISR) | DMA Controller |
| CPU utilization | Very poor (waits in loop) | Good (only interrupted per word) | Highest (interrupted once per block) |
| Hardware cost | Minimal | Interrupt controller | DMA controller + bus arbitration |
| Best for | Simple low-speed devices | Moderate-rate keyboards/UART | High-speed bulk transfers (Disk/NIC) |

## Privileged vs Non-Privileged Instructions
| Point | Privileged Instructions | Non-Privileged Instructions |
|---|---|---|
| Allowed CPU mode | Kernel / Supervisor mode only | Both User and Kernel modes |
| Examples | `HLT`, I/O instructions, `PSW` / MMU updates | `ADD`, `SUB`, `MOV`, user branches |
| User-mode violation | Causes illegal-instruction trap | Runs normally |

## Pipelined vs Non-Pipelined Architecture
| Point | Non-Pipelined | Pipelined |
|---|---|---|
| Execution style | One instruction completes before next begins | Multiple instructions overlap across $k$ stages |
| Throughput | Low ($1 / (k\tau)$) | High (approaches $1/\tau$) |
| Hardware utilization | Low (units idle most of the time) | High (all stages busy concurrently) |
| Hazards & latches | None | Requires pipeline registers & hazard logic |

## Direct vs Fully Associative vs Set-Associative Cache Mapping
| Point | Direct Mapped | Fully Associative | $k$-Way Set-Associative |
|---|---|---|---|
| Block placement | 1 fixed line ($j \bmod C$) | Any line in cache | Any of $k$ lines in set ($j \bmod S$) |
| Address fields | `[Tag | Line | Offset]` | `[Tag | Offset]` | `[Tag | Set | Offset]` |
| Comparators needed | $1$ | $C$ (all lines) | $k$ |
| Conflict misses | High | Zero | Low |
| Hardware cost | Lowest | Highest | Balanced |

## Write-Through vs Write-Back Cache Policy
| Point | Write-Through | Write-Back |
|---|---|---|
| On write hit | Updates both Cache and Main RAM | Updates Cache only; sets `Dirty = 1` |
| Write speed | Slower (waits for RAM / write buffer) | Fast (cache speed) |
| Bus traffic | High | Low |
| Consistency | Cache & RAM always match | RAM lags until dirty line is evicted |

## Contiguous vs Non-Contiguous Memory Allocation
| Point | Contiguous Allocation | Non-Contiguous Allocation (Paging) |
|---|---|---|
| Address space | Single continuous physical block | Split into fixed pages across non-adjacent frames |
| External fragmentation | Present | Eliminated |
| Translation overhead | Simple base + limit check | Page table + TLB lookup |
