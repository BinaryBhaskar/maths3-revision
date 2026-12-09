# Unit 1 | Basic Computer Organization, ISA & RTL

## t-func-blocks | Functional blocks, architecture vs organization & ISA | sims:
A digital computer consists of four interconnected **functional blocks**:
1. **Input Unit:** Accepts programs and data from external devices (keyboard, sensors) and converts them to binary.
2. **Memory Unit:** Stores instructions and data (primary RAM/ROM + fast CPU cache + secondary storage).
3. **Central Processing Unit (CPU):** Contains the **ALU** (performs arithmetic/logic operations), **Registers** (high-speed local storage: `PC`, `IR`, `MAR`, `MDR`, `AC`), and **Control Unit (CU)** (fetches, decodes, and generates timing/control signals coordinating all blocks).
4. **Output Unit:** Delivers processed results to displays, printers, or actuators.

**Computer Architecture vs. Computer Organization:**
- **Computer Architecture** covers attributes visible to a programmer (instruction set, data types, addressing modes, I/O mechanisms — *what* the system does).
- **Computer Organization** covers operational hardware units and interconnections realizing the architecture (control signals, memory technology, bus widths, adders — *how* it implements it).

### Hinglish
Architecture matlab programmer ko jo dikhta hai (ISA, registers, addressing modes — jaise car ki driving controls), aur Organization matlab andar ki hardware wiring (control signals, buses, ALU design — jaise car ka engine). Ek hi architecture ke alag-alag organizations ho sakte hain!

### Exam answer
**Functional Blocks of a Computer:**
```text fig=coa-vonneumann
+-------+     +---------------------------+     +--------+
| Input |---->|            CPU            |---->| Output |
| Unit  |     | [Control Unit] <-> [ALU]  |     |  Unit  |
+-------+     |        [Registers]        |     +--------+
              +---------------------------+
                           ^ |
                           | v
                    +---------------+
                    |  Memory Unit  |
                    +---------------+
```
1. **CPU:** Executes instructions via ALU (arithmetic/logic), Control Unit (sequencing and control signals), and internal registers.
2. **Memory Unit:** Holds active instructions and data words addressed by `MAR` and transferred via `MDR`.
3. **Input/Output Subsystems:** Interface external peripherals with the system bus.

**Architecture vs. Organization:** Architecture defines the Instruction Set Architecture (ISA) and logical behaviour (e.g., x86 ISA), while Organization defines the microarchitectural hardware implementation (e.g., cache hierarchy, pipeline depth, multiplier circuits).

## t-exec-rtl | Instruction execution cycle & Register Transfer Language (RTL) | sims:
Every machine instruction runs through the **Instruction Execution Cycle** (Fetch–Decode–Execute–Interrupt):
1. **Fetch:** `PC` holds the next instruction's address. `MAR <- PC`; Memory read into `MDR`; `IR <- MDR`; `PC <- PC + 1`.
2. **Decode:** Control Unit decodes the opcode and addressing mode bits in `IR`.
3. **Operand Fetch (if memory operand):** Effective address is placed in `MAR`, operand read into `MDR`.
4. **Execute:** ALU or control logic performs the operation (e.g., `AC <- AC + MDR`) and updates flags.
5. **Interrupt Check:** CPU checks pending interrupt lines before starting the next cycle.

**Register Transfer Language (RTL):** Symbolic notation describing micro-operations among hardware registers.
- **Basic Components:** Registers (`R1`, `PC`, `MAR`), transfers (`<-`), control conditions (`P: R2 <- R1`, meaning transfer happens only when $P=1$), arithmetic/logic (`R3 <- R1 + R2`), and shift micro-operations (`shl R1`).
- **Common Bus System:** Multiplexers or tri-state buffers select which register drives the shared bus each clock cycle.

### Hinglish
Instruction cycle ka 4-step mantra yaad rakho: **Fetch -> Decode -> Execute -> (Interrupt)**. Fetch ke char classic RTL lines exam mein likh doge (`MAR <- PC`, `MBR <- M[MAR]`, `IR <- MBR`, `PC <- PC + 1`) toh pure marks pakke!

### Exam answer
**Instruction Execution Cycle (with RTL):**
1. **Fetch Cycle:**
   - $T_0$: $\text{MAR} \leftarrow \text{PC}$
   - $T_1$: $\text{MDR} \leftarrow M[\text{MAR}],\quad \text{PC} \leftarrow \text{PC} + 1$
   - $T_2$: $\text{IR} \leftarrow \text{MDR}$
2. **Decode:** Control Unit inspects $\text{IR}[\text{opcode}]$ and addressing bits to generate control signals.
3. **Operand Fetch (Indirect/Memory):** If indirect bit $I=1$, $\text{MAR} \leftarrow \text{IR}[\text{addr}]$, $\text{MAR} \leftarrow M[\text{MAR}]$, then $\text{MDR} \leftarrow M[\text{MAR}]$.
4. **Execute:** E.g. for `ADD X`: $\text{AC} \leftarrow \text{AC} + \text{MDR}$.
5. **Store / Interrupt Check:** Write result if needed; check `IEN` and interrupt flag before next fetch.

**Register Transfer Language (RTL):** A formal notation for specifying micro-operations between registers:
- Conditional transfer: $P: R_2 \leftarrow R_1$ (if control signal $P=1$, copy $R_1$ to $R_2$ on clock edge).
- Simultaneous ops: $T_1: R_3 \leftarrow R_1 + R_2,\; R_1 \leftarrow 0$.

## t-addr-modes | Addressing modes & CPU instruction set case studies (RISC/CISC) | sims:
**Addressing Modes** specify how the effective address ($EA$) of an operand is computed from the instruction's address field ($A$):

| Mode | Effective Address ($EA$) | Example / Use |
|---|---|---|
| Implied / Implicit | Fixed in opcode (`AC` or stack) | `CMA`, `HLT` |
| Immediate | Operand $= A$ (inside instruction) | Constants (`ADD #5`) |
| Direct (Absolute) | $EA = A$ | Global/static variables |
| Indirect | $EA = M[A]$ | Pointers |
| Register | Operand in register $R$ | Fast local variables |
| Register Indirect | $EA = [R]$ | Array traversal (`*ptr`) |
| Indexed / Base-Register | $EA = A + [R_{idx}]$ | Arrays (`arr[i]`), structs |
| Relative | $EA = \text{PC} + A$ | Position-independent branches |
| Auto-increment / decrement | $EA = [R]$, then $R \leftarrow R \pm d$ | Stack push/pop, loops |

**CPU Instruction Set Case Studies (RISC vs. CISC):**
- **CISC (e.g., Intel x86):** Variable-length instructions, many complex addressing modes, memory-to-memory operations, microprogrammed control.
- **RISC (e.g., ARM, MIPS):** Fixed-length 32-bit instructions, Load/Store architecture (only `LOAD`/`STORE` touch memory), large general-purpose register file, hardwired single-cycle control, ideal for pipelining.

### Hinglish
Addressing modes mein bas ek table yaad rakhna: **Immediate** mein data khud instruction ke andar hota hai (`0` memory access); **Direct** mein `1` memory access; **Indirect** mein `2` memory accesses (pehle pointer padho, phir data!).

### Exam answer
**Definition:** An addressing mode defines the rule for interpreting or modifying the address field of an instruction to obtain the **Effective Address (EA)** of the operand.

**Key Addressing Modes:**
1. **Immediate:** Operand is directly part of the instruction (`MOV R1, #20`). Fast, zero extra memory reads.
2. **Direct:** Address field holds operand's memory address ($EA = A$).
3. **Indirect:** Address field points to a memory location holding the actual address ($EA = M[A]$).
4. **Register & Register Indirect:** Operand is in register $R$, or $EA = [R]$.
5. **Indexed:** $EA = A + \text{Index Register}$, ideal for stepping through arrays.
6. **PC-Relative:** $EA = \text{PC} + \text{Offset}$, used for loops and relocatable branches.

**RISC vs. CISC Case Study:** MIPS/ARM (RISC) use uniform 32-bit instructions and load/store memory access for high pipeline throughput, whereas x86 (CISC) provides compact variable-length instructions with rich memory-operand modes.

# Unit 2 | Data Representation & Computer Arithmetic

## t-data-rep | Data representation: signed, fixed/floating-point (IEEE 754) & characters | sims: ieee754?x=-12.375&prec=32 ; ieee754?x=-12.375&prec=64 ; numsys?n=45.625&from=10
**Signed Integer Representations ($n$ bits):**
- **Sign-Magnitude:** MSB is sign (`0` = $+$, `1` = $-$), remaining $n-1$ bits give magnitude. Range: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$. Has two zeros (`+0`, `-0`).
- **1's Complement:** Negative numbers formed by bitwise inversion. Range: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$; also has two zeros.
- **2's Complement:** Bitwise inversion + `1`. Range: $-2^{n-1}$ to $+(2^{n-1}-1)$; unique zero; standard in all modern CPUs.

**Fixed-Point vs. Floating-Point:**
- **Fixed-Point:** Binary point is fixed at a constant position (fast integer/DSP hardware, narrow dynamic range).
- **Floating-Point (IEEE 754):** Represents $(-1)^S \times (1.M) \times 2^{E - \text{Bias}}$:
  - **Single Precision (32-bit):** 1 sign bit, 8-bit biased exponent ($\text{Bias} = 127$), 23-bit mantissa/fraction.
  - **Double Precision (64-bit):** 1 sign bit, 11-bit biased exponent ($\text{Bias} = 1023$), 52-bit mantissa.
  The **exponent** determines scale/magnitude range; the **mantissa** determines precision.

**Character Representation:** **ASCII** (7-bit, 128 chars), **EBCDIC** (8-bit IBM mainframe), **Unicode / UTF-8** (universal multilingual standard).

### Hinglish
IEEE 754 ka 32-bit split yaad rakhna: **1 + 8 + 23 = 32** (bias 127), aur 64-bit mein **1 + 11 + 52 = 64** (bias 1023). Magnitude range **Exponent** decide karta hai aur accuracy/precision **Mantissa**!

### Exam answer
**1. Signed Representations (4-bit example for $-5$):**
- $+5 = 0101_2$
- Sign-Magnitude $-5 = 1101_2$
- 1's Complement $-5 = 1010_2$
- 2's Complement $-5 = 1011_2$

**2. IEEE 754 Single Precision Example ($-12.375$):**
1. Sign bit $S = 1$ (negative).
2. Convert magnitude to binary: $12 = 1100_2$, $0.375 = 0.011_2 \implies 1100.011_2$.
3. Normalize: $1.100011_2 \times 2^3$.
4. Biased exponent: $E = 3 + 127 = 130 = 10000010_2$.
5. 23-bit mantissa $M = 10001100000000000000000_2$.
Result: `1 10000010 10001100000000000000000` (`0xC1460000`).

## t-add-sub | Integer addition, subtraction, ripple carry & carry look-ahead adders | sims:
**Signed Integer Addition & Subtraction (2's Complement):**
Using registers `A`, `B`, and overflow flag `V`:
- To compute $A + B$: pass $A$ and $B$ to parallel adder with $C_{in}=0$.
- To compute $A - B$: take 2's complement of $B$ ($B' + 1$) using XOR gates controlled by mode $M=1$, and add to $A$: $A + B' + 1$.
- **Overflow Check:** Occurs only when adding two same-sign numbers produces the opposite sign: $V = C_{n} \oplus C_{n-1}$.

**Hardware Adders:**
- **Ripple Carry Adder (RCA):** Cascades $n$ Full Adders; carry ripples sequentially from LSB to MSB, giving delay $O(n)$ (slower).
- **Carry Look-Ahead Adder (CLA):** Pre-computes all carries in parallel using $G_i = A_i B_i$ (Generate) and $P_i = A_i \oplus B_i$ (Propagate):
  $$C_{i+1} = G_i + P_i C_i$$
  Delay drops from $O(n)$ to $O(1)$ gate levels (much faster than RCA).

### Hinglish
2's complement mein subtraction alag circuit se nahi hota — bas XOR gates laga ke $B$ ko invert karo aur initial carry $C_0 = 1$ de do! Aur overflow tab hota hai jab do positive ko jodo toh negative aa jaaye (ya do negative se positive), yani $V = C_{in} \oplus C_{out}$ at MSB.

### Exam answer
**Integer Addition/Subtraction Flow (2's Complement Hardware):**
```text fig=coa-addsub
           [Start: Operands A, B]
                     |
          +----------+----------+
          | Add (M=0)           | Subtract (M=1)
          v                     v
   [AC <- A + B]        [AC <- A + B' + 1]
          |                     |
          +----------+----------+
                     v
       [Check Overflow: V = Cn ^ C(n-1)]
                     |
                   [End]
```
**Example ($+7 - 5$ in 4-bit 2's complement):**
$+7 = 0111$, $+5 = 0101 \implies -5 = 1011$.
$0111 + 1011 = 1\ 0010$. End carry $C_4 = 1$, $C_3 = 1 \implies V = 1 \oplus 1 = 0$ (no overflow). Result $= 0010_2 = +2$.

## t-mult | Multiplication: sign-magnitude, Booth's algorithm & carry-save | sims: booth?m=7&q=-3&bits=4
**1. Sign-Magnitude (Shift-and-Add) Multiplication:**
- Sign of result: $S_p = S_M \oplus S_Q$.
- Magnitude uses registers `A` (0), `Q` (multiplier), `B` (multiplicand), `E` (carry), and counter `SC = n`:
  - Check $Q_0$: if $Q_0 = 1$, `EA <- A + B`; if $Q_0 = 0$, skip addition.
  - Arithmetic/logical right shift `EAQ` by 1 bit; decrement `SC` until `SC = 0`. Product is in `AQ`.

**2. Booth's Multiplication Algorithm (Signed 2's Complement):**
Handles positive and negative numbers directly without sign conversion by scanning adjacent multiplier bit pair $(Q_0, Q_{-1})$:
- `00` or `11`: No arithmetic operation, just **Arithmetic Right Shift (ASR)** `A, Q, Q_{-1}`.
- `10` (start of 1s block): `A <- A - M`, then **ASR** `A, Q, Q_{-1}`.
- `01` (end of 1s block): `A <- A + M`, then **ASR** `A, Q, Q_{-1}`.
Repeat for $n$ steps; final $2n$-bit product is in `AQ`.

**3. Carry-Save Multiplier (CSA):** Uses Carry-Save Adders to reduce partial products without carry propagation until the final row, speeding up fast hardware multipliers.

### Hinglish
Booth's algorithm mein `Q0` aur `Q(-1)` ki jodi dekhte hain: **`10` matlab Minus (`A - M`)**, **`01` matlab Plus (`A + M`)**, aur **`00`/`11` matlab sirf Shift**! Shift hamesha **Arithmetic Right Shift** hota hai — matlab `A` ki MSB (sign bit) copy karni mat bhoolna!

### Exam answer
**Booth's Algorithm Flow & Example ($M = +7 = 0111$, $Q = -3 = 1101$, 4 bits):**
1. Initialize: `A = 0000`, `Q = 1101`, `Q_{-1} = 0`, `M = 0111`, `-M = 1001`, `Count = 4`.

| Step | `Q0 Q_{-1}` | Operation | `A` | `Q` | `Q_{-1}` |
|---|---|---|---|---|---|
| Init | — | — | `0000` | `1101` | `0` |
| 1 | `1 0` | `A <- A - M` (`1001`) | `1001` | `1101` | `0` |
|   |       | ASR `A,Q,Q_{-1}` | `1100` | `1110` | `1` |
| 2 | `0 1` | `A <- A + M` (`0011`) | `0011` | `1110` | `1` |
|   |       | ASR `A,Q,Q_{-1}` | `0001` | `1111` | `0` |
| 3 | `1 0` | `A <- A - M` (`1010`) | `1010` | `1111` | `0` |
|   |       | ASR `A,Q,Q_{-1}` | `1101` | `0111` | `1` |
| 4 | `1 1` | ASR only | `1110` | `1011` | `1` |

Final product in `AQ`: `1110 1011` (2's comp of `0001 0101` $= 21$) $= \boxed{-21}$.

### Code | Booth's signed multiplication simulator
```cpp
#include <iostream>
using namespace std;

int main() {
    int M, Q, bits;
    cout << "Enter M, Q, and bit-width (e.g. 7 -3 4): ";
    cin >> M >> Q >> bits;

    int mask = (1 << bits) - 1;
    int signBit = 1 << (bits - 1);
    int A = 0, q = Q & mask, q_1 = 0, m = M & mask;

    auto toSigned = [&](int val) {
        return (val & signBit) ? (val - (1 << bits)) : val;
    };

    for (int step = 0; step < bits; step++) {
        int q0 = q & 1;
        if (q0 == 1 && q_1 == 0) A = (A - m) & mask;
        else if (q0 == 0 && q_1 == 1) A = (A + m) & mask;

        int new_q_1 = q & 1;
        int a_lsb = A & 1;
        int a_msb = A & signBit;
        A = (A >> 1) | a_msb;
        q = (q >> 1) | (a_lsb << (bits - 1));
        q_1 = new_q_1;
    }

    int combined = (A << bits) | q;
    int fullSign = 1 << (2 * bits - 1);
    int result = (combined & fullSign) ? (combined - (1 << (2 * bits))) : combined;
    cout << "Product = " << result << endl;
    return 0;
}
```
```stdin
7 -3 4
```

## t-div-fp | Division (restoring & non-restoring) & floating-point arithmetic | sims: divide?kind=restoring&q=11&m=3&bits=4 ; divide?kind=nonrestoring&q=11&m=3&bits=4
**Unsigned Integer Division** (Dividend in `Q`, Divisor in `M`, `A = 0`, `Count = n`):
- **Restoring Division:**
  1. Left-shift `A, Q` by 1 bit.
  2. Subtract: `A <- A - M`.
  3. If $A < 0$ (MSB $= 1$): set $Q_0 = 0$ and **restore** `A <- A + M`; else set $Q_0 = 1$.
  4. Repeat $n$ times. Quotient in `Q`, Remainder in `A`.
- **Non-Restoring Division:** Avoids the extra restore step inside the loop:
  1. If $A \ge 0$: shift left `AQ`, then `A <- A - M`; else shift left `AQ`, then `A <- A + M`.
  2. If new $A \ge 0$: $Q_0 = 1$; else $Q_0 = 0$.
  3. After $n$ cycles, if final $A < 0$, perform one correction `A <- A + M`.

**Floating-Point Arithmetic:**
- **Addition/Subtraction:** Align exponents by shifting the smaller number's mantissa right, add/subtract mantissas, then normalize and round.
- **Multiplication:** Multiply mantissas, add exponents (subtract bias once), XOR signs, normalize.
- **Division:** Divide mantissas, subtract exponents (add bias once), XOR signs, normalize.

### Hinglish
Restoring vs Non-Restoring mein bas ek farq hai: Restoring mein har negative step pe turant `A + M` karke restore karte hain, jabki Non-Restoring mein aage badh jaate hain aur agle step mein shift ke baad `A + M` karte hain (bas last mein agar $A < 0$ bache toh ek baar `A + M` kar do!).

### Exam answer
**Restoring Division Algorithm Flowchart & Trace ($11 \div 3$ in 4 bits: $Q=1011, M=0011$):**
```text fig=coa-restoring
  [Init: A=0, Q=Dividend, M=Divisor, Count=n]
                       |
                       v
              [Shift Left A, Q]
                       |
                       v
                 [A <- A - M]
                  /         \
            (A < 0)         (A >= 0)
               /               \
     [Q0 <- 0; A <- A+M]    [Q0 <- 1]
               \               /
                v             v
              [Count <- Count - 1]
                       | (Count > 0: loop)
                       v
        [Quotient = Q, Remainder = A]
```
Trace ($Q=1011, M=0011, A=0000$):
1. Shift `AQ`: `0001 011_`. `A-M = 1110 (<0)` $\to$ `Q0=0`, restore `A=0001` (`Q=0110`).
2. Shift `AQ`: `0010 110_`. `A-M = 1111 (<0)` $\to$ `Q0=0`, restore `A=0010` (`Q=1100`).
3. Shift `AQ`: `0101 100_`. `A-M = 0010 (>=0)` $\to$ `Q0=1`, `A=0010` (`Q=1001`).
4. Shift `AQ`: `0101 001_`. `A-M = 0010 (>=0)` $\to$ `Q0=1`, `A=0010` (`Q=0011`).
Result: Quotient $Q = 0011_2 = \boxed{3}$, Remainder $A = 0010_2 = \boxed{2}$.

# Unit 3 | x86, Control Unit, Memory & I/O Systems

## t-x86-cu | x86 architecture, CPU control unit (hardwired vs microprogrammed) & hypothetical CPU | sims:
**Introduction to x86 Architecture (8086/IA-32):**
- **Execution Unit (EU):** 16/32-bit general registers (`AX/EAX` accumulator, `BX`, `CX` count, `DX`), index/pointer registers (`SP`, `BP`, `SI`, `DI`), ALU, and `FLAGS`.
- **Bus Interface Unit (BIU):** 6-byte instruction prefetch queue and 16-bit segment registers (`CS`, `DS`, `SS`, `ES`) generating 20-bit physical addresses: $\text{PA} = (\text{Segment} \times 16) + \text{Offset}$.

**CPU Control Unit Design:**
- **Hardwired Control Unit:** Implemented as a fixed combinational/sequential hardware FSM (instruction decoder + step counter + logic gates). Very **fast**, ideal for RISC, but rigid and hard to modify.
- **Microprogrammed Control Unit:** Stores control signals as **microinstructions** in a **Control Memory (ROM)**. A sequencer fetches micro-routines per machine instruction. Easy to update and design complex CISC sets, though slightly slower due to control-store lookup.

**Simple Hypothetical CPU Case Study:** A basic accumulator CPU uses 12-bit addresses and 16-bit words (`MAR`, `PC`, `IR`, `AC`, `DR`), 4-bit opcode (e.g., `LDA`, `ADD`, `STA`, `JMP`), and a 2-phase Fetch–Execute control unit.

### Hinglish
Hardwired matlab "hardware gates se pakki wiring" (tez par badalna mushkil — RISC), aur Microprogrammed matlab "Control Memory ke andar micro-code program" (thoda slow par flexible — CISC). x86 ka physical address formula: `Segment * 16 + Offset`!

### Exam answer
**Hardwired vs. Microprogrammed Control Unit:**
| Point | Hardwired Control | Microprogrammed Control |
|---|---|---|
| Implementation | Logic gates, decoders, flip-flops (FSM) | Control Memory (ROM) storing microinstructions |
| Speed | Very fast (hardware propagation only) | Slower (requires control memory read) |
| Flexibility / Modification | Difficult (requires hardware redesign) | Easy (update microprogram in ROM) |
| Complexity handling | Best for simple instruction sets (RISC) | Best for complex instruction sets (CISC) |

**x86 Architecture Highlights:** Divided into **BIU** (handles memory fetches, instruction queue, and segmented addressing $\text{PA} = \text{Seg}\times 10_{16} + \text{Offset}$) and **EU** (decodes and executes instructions using `AX, BX, CX, DX`, `SP, BP, SI, DI`, ALU, and `FLAGS`).

## t-mem-sys | Memory system design: semiconductor technologies & organization | sims:
**Semiconductor Memory Technologies:**
- **SRAM:** 6-transistor flip-flop cell; fast ($1\text{–}10\text{ ns}$), no refresh needed, lower density; used in L1/L2/L3 caches.
- **DRAM:** 1 transistor + 1 capacitor cell; capacitor discharges over milliseconds so requires **periodic refresh**; high density, low cost; used in main memory (DDR SDRAM).
- **ROM / Flash:** Non-volatile memory (Masked ROM, PROM, EPROM, EEPROM, NOR/NAND Flash) storing BIOS/firmware.

**Memory Organization:** Organized as a 2D array of $2^k$ words $\times$ $m$ bits, accessed via row/column decoders, sense amplifiers, and `CS`/`RD`/`WR` lines. Larger memories are built by arranging $1\text{K}$ or $64\text{K}$ chips in banks using address decoding.

### Hinglish
DRAM mein ek capacitor hota hai jo charge leak karta hai — isliye baar-baar **refresh** karna padta hai! SRAM mein flip-flop hota hai, no refresh, isliye super-fast cache mein lagta hai.

### Exam answer
**Semiconductor Memory Technologies & Organization:**
1. **SRAM vs. DRAM:** SRAM stores bits in 6T bistable latches (fast, static, expensive — Cache); DRAM stores charge on a 1T+1C cell (dense, cheap, requires refresh — Main RAM).
2. **Non-volatile ROMs:** PROM, EPROM (UV-erased), EEPROM/Flash (electrically erased) retain firmware without power.
3. **2D Cell Matrix Organization:** A $k$-bit address splits into Row Address and Column Address decoders selecting a bit cell at their intersection, minimizing decoder hardware from $O(2^k)$ to $O(2^{k/2})$.

## t-io-dma | Peripheral devices, I/O interface, programmed/interrupt I/O, DMA, SCSI & USB | sims:
**Peripheral Devices & I/O Interface:** Peripherals (keyboards, disks, printers) differ from the CPU in speed, word size, and electrical/electromechanical signalling. An **I/O Device Interface** bridges this gap by providing: (1) address decoding, (2) data buffering, (3) status/control registers, and (4) speed synchronization/handshaking.

**Three I/O Transfer Modes:**
1. **Programmed I/O (Polling):** CPU continuously checks the device status flag in a busy-wait loop and transfers data byte-by-byte. Simple, but wastes CPU cycles.
2. **Interrupt-Driven I/O:** CPU executes other tasks; when ready, the device asserts an **interrupt (`INTR`)**, CPU saves state, runs the ISR to transfer data, and resumes.
3. **Direct Memory Access (DMA):** A **DMA Controller** takes control of system buses (`HOLD` / `HLDA`) and transfers large data blocks directly between I/O and RAM without CPU intervention per word (supports **Burst** and **Cycle-Stealing** modes).

**Standard I/O Interfaces:**
- **SCSI (Small Computer System Interface):** Parallel/serial daisy-chained high-speed bus supporting up to 8/16 storage peripherals with intelligent block commands.
- **USB (Universal Serial Bus):** Hot-pluggable, serial differential bus (`D+`, `D-`) using host-polled packet trees, supporting up to 127 devices and 4 transfer types (Control, Bulk, Interrupt, Isochronous).

### Hinglish
Teen I/O modes ki kahani: **Programmed I/O** mein CPU baar-baar poochta hai "ready ho?" (time waste); **Interrupt I/O** mein device khud ghanti bajata hai; aur **DMA** mein CPU bus chhod deta hai aur DMA controller seedha RAM-to-I/O bulk transfer kar deta hai!

### Exam answer
**1. Function of an I/O Device Interface:** Resolves speed, format, and voltage mismatches between the fast electronic CPU and slow electromechanical peripherals via address decoding, data/status registers, and handshaking signals.

**2. Direct Memory Access (DMA):**
```text fig=coa-dma
[CPU] <--- HOLD / HLDA ---> [DMA Controller] <---> [I/O]
  |                                |
  +======= Address/Data/Ctrl ======+=====> [Main Memory]
```
1. CPU programs the DMA controller with Starting Address, Word Count, and Read/Write direction, then resumes other work.
2. DMA asserts `HOLD` (`BR`) to request the bus; CPU releases buses and replies `HLDA` (`BG`).
3. DMA transfers the entire block directly between I/O and RAM (Burst or Cycle-Stealing), then raises an interrupt upon completion.

## t-priv-int | Privileged instructions, interrupts, exceptions & process states | sims:
- **Privileged vs. Non-Privileged Instructions:**
  - **Privileged (Kernel-mode) Instructions** can execute only when the CPU is in supervisor/kernel mode (e.g., `HLT`, I/O port access, modifying `PSW`/interrupt enable bits, page-table updates). Executing them in user mode triggers a **protection trap**.
  - **Non-Privileged (User-mode) Instructions** are safe arithmetic, logic, load/store, and branch instructions allowed for all user programs.
- **Software Interrupts & Exceptions:**
  - **Hardware Interrupt:** Asynchronous external signal (e.g., I/O ready, timer).
  - **Software Interrupt (`INT` / `SYSCALL`):** Synchronous instruction used by user programs to request OS kernel services.
  - **Exception (Trap/Fault):** Synchronous CPU-detected error (divide-by-zero, page fault, illegal opcode).
- **Role of Interrupts in Process State Transitions:** A timer interrupt moves a **Running** process back to **Ready** (preemptive scheduling); an I/O request moves it to **Blocked/Waiting**, and the I/O completion interrupt moves it from **Blocked** back to **Ready**.

### Hinglish
**Privileged instructions** sirf OS (Kernel mode) chala sakta hai (jaise `HLT` ya interrupt disable karna); user program chalaye toh CPU exception maar deta hai! Aur **timer interrupt** ki wajah se hi OS ek process ko Running se Ready mein bhej ke multitasking karta hai.

### Exam answer
**Privileged vs. Non-Privileged Instructions:**
| Point | Privileged Instructions | Non-Privileged Instructions |
|---|---|---|
| Execution mode | Kernel / Supervisor mode only | Both User and Kernel modes |
| Purpose | Hardware control, I/O, memory management, `HLT` | Arithmetic, logic, user branches, reading registers |
| User-mode attempt | Causes illegal-instruction trap to OS | Executes normally |

**Role of Interrupts in Process Transitions:** When a process issues a blocking I/O syscall (software interrupt), the OS saves its PCB and moves it from **Running $\to$ Blocked**. When the disk/I/O finishes, a hardware interrupt invokes the ISR, which moves the process from **Blocked $\to$ Ready**; timer interrupts drive **Running $\to$ Ready** time-slicing.

# Unit 4 | Pipelining & Parallel Processors

## t-pipelining | Pipelining concepts, stages, throughput & speedup | sims: pipeline?stages=4&n=5
**Pipelining** decomposes sequential instruction execution into $k$ independent hardware **stages** (e.g., 4-stage `IF | ID | EX | WB` or 5-stage RISC) separated by inter-stage pipeline latches/registers. Multiple instructions overlap in execution like an assembly line.

**Performance Formulas ($k$ stages, clock period $\tau = \max(t_i) + t_{\text{latch}}$, $n$ instructions):**
- **Total Pipeline Time:** $T_{\text{pipe}} = (k + n - 1)\,\tau$.
- **Non-Pipelined Time:** $T_{\text{non}} = n \cdot t_n$ (where $t_n \approx \sum t_i$).
- **Speedup:** $S = \frac{T_{\text{non}}}{T_{\text{pipe}}} = \frac{n \cdot t_n}{(k + n - 1)\tau} \xrightarrow{n \to \infty} \frac{t_n}{\tau} \approx k$ (ideal speedup).
- **Throughput:** Number of tasks completed per unit time $= \frac{n}{(k+n-1)\tau} \xrightarrow{n \to \infty} \frac{1}{\tau}$ (1 instruction/clock).

### Hinglish
Pipeline ka master formula rat lo: **$T_{\text{pipe}} = (k + n - 1) \cdot \tau$**, jahan $\tau = \max(\text{stage delays}) + \text{register delay}$! Pehle task ko $k\tau$ time lagta hai, aur uske baad har agle clock cycle pe ek naya output nikalta rehta hai!

### Exam answer
**Non-Pipelined vs. Pipelined Execution:**
- **Non-Pipelined:** Instruction $I_2$ begins only after $I_1$ finishes all stages (low hardware utilization).
- **Pipelined:** $k$ stages operate concurrently on $k$ different instructions (`IF`, `ID`, `EX`, `WB`), boosting **throughput** up to $k\times$ without reducing single-instruction latency.

```text fig=coa-pipeline
Clock:   1    2    3    4    5    6
I1:    [IF] [ID] [EX] [WB]
I2:         [IF] [ID] [EX] [WB]
I3:              [IF] [ID] [EX] [WB]
```

**Throughput & Speedup Example:**
For a 4-stage pipeline with delays $150, 120, 160, 140\text{ ns}$ and latch delay $5\text{ ns}$ processing $n = 1000$ items:
1. Clock cycle $\tau = \max(150, 120, 160, 140) + 5 = 165\text{ ns}$.
2. Total time $T_{\text{pipe}} = (k + n - 1)\tau = (4 + 1000 - 1) \times 165\text{ ns} = 1003 \times 165 = \boxed{165,495\text{ ns}}$.

## t-hazards | Pipeline hazards (structural, data, control) & solutions | sims: pipeline?stages=4&n=5
A **pipeline hazard** is a condition that prevents the next instruction in the instruction stream from executing during its designated clock cycle, causing stalls (bubbles):

1. **Structural Hazard:** Two instructions require the same hardware resource simultaneously (e.g., single memory port accessed by `IF` and `MEM`).
   *Fix:* Separate instruction & data caches (Harvard architecture), add dedicated ALU/register ports.
2. **Data Hazard:** An instruction depends on the result of a prior in-flight instruction:
   - **RAW (Read After Write — True dependency):** `ADD R1, R2, R3` followed by `SUB R4, R1, R5`.
   - **WAR / WAW:** Name dependencies resolved by **register renaming**.
   *Fix:* **Data Forwarding (Bypassing)** from `EX/MEM` or `MEM/WB` latches, hardware **stalling (NOP bubbles)**, or compiler instruction scheduling.
3. **Control (Branch) Hazard:** Pipelining fetches wrong instructions after a conditional branch before the target/outcome is known.
   *Fix:* **Branch prediction**, delayed branching, or flushing the pipeline on misprediction.

### Hinglish
Teen hazards yaad rakhna: **Structural** = hardware ki kami (1 hi memory hai); **Data** = pichhle instruction ka result abhi ready nahi (RAW); **Control** = branch `if/else` ki wajah se galat raasta fetch ho gaya! Data hazard ka best jugaad hai **Operand Forwarding**!

### Exam answer
**Types of Pipeline Hazards & Mitigation:**
1. **Structural Hazard:** Resource conflict (e.g., unified L1 cache for instruction fetch and data load). *Solution:* Separate I-cache and D-cache or duplicate functional units.
2. **Data Hazard (RAW Example):**
   ```text
   I1: ADD R1, R2, R3   (writes R1 in WB)
   I2: SUB R4, R1, R5   (reads R1 in ID -- stale value!)
   ```
   *Solution:* **Forwarding (bypassing)** routes `R1` directly from `EX` output to `I2`'s ALU input, eliminating stalls (except 1-cycle load-use stall).
3. **Control Hazard:** Caused by branches/jumps changing `PC`. *Solution:* Static/dynamic **branch prediction**, branch target buffers (BTB), and pipeline flush on misprediction.

## t-parallel | Parallel processors, concurrent memory access & cache coherency | sims:
**Parallel Processors (Flynn's Classification):**
- **SISD:** Single Instruction, Single Data (conventional uniprocessor).
- **SIMD:** Single Instruction, Multiple Data (vector/array processors, GPU warps).
- **MISD:** Multiple Instruction, Single Data (theoretical/systolic fault-tolerant pipelines).
- **MIMD:** Multiple Instruction, Multiple Data (modern multi-core SMPs and clusters).

**Concurrent Access to Memory & Cache Coherency:**
In shared-memory multiprocessors (SMPs), multiple cores hold private caches of the same shared RAM block. If Core 1 updates variable $X$ in its private cache while Core 2 holds a stale copy of $X$, **cache incoherence** occurs.

**Cache Coherency Solutions:**
- **Snooping Protocols (e.g., MSI / MESI):** Every cache controller monitors the shared bus; on a write, other copies are **invalidated** (write-invalidate) or **updated** (write-update).
- **Directory-Based Protocols:** A central directory tracks which processors share each block (scales to many cores).

### Hinglish
Flynn's 4 classes: SISD (normal CPU), SIMD (GPU/vector — ek command, multiple data), MISD (rare), MIMD (aaj ke multi-core processors!). Aur **Cache Coherency** matlab sabhi cores ke private cache mein ek hi memory address ki consistent value rehni chahiye (MESI protocol)!

### Exam answer
**Parallel Processors & Cache Coherency:**
- **Parallel Architectures:** Multi-core processors (MIMD) execute multiple independent instruction streams concurrently, while SIMD units apply one instruction across data arrays.
- **Cache Coherency Problem:** When two processors cache the same shared memory address and one modifies its local copy, the other holds stale data.
- **Coherency Mechanisms:**
  1. **Write-Invalidate Snooping (MESI):** Writing processor broadcasts an invalidation signal on the shared bus so all other caches mark their copy **Invalid (`I`)**; states are Modified, Exclusive, Shared, Invalid.
  2. **Write-Update:** Broadcasts the new data value to update all other cached copies.
  3. **Directory Protocol:** Tracks sharer bitmasks per memory block for scalable distributed shared memory.

# Unit 5 | Hierarchical Memory & Cache Organization

## t-mem-hier | Memory hierarchy, interleaving & address translation (TLB/EMAT) | sims:
**Hierarchical Memory Organization:** Balances speed, cost, and size by stacking small fast memories near the CPU and large slow memories further away:
$$\text{Registers} \to \text{L1/L2/L3 Cache (SRAM)} \to \text{Main Memory (DRAM)} \to \text{Secondary Storage (SSD/HDD)}$$
Relies on **Locality of Reference** (temporal and spatial) so most accesses hit fast levels.

**Memory Interleaving:** Splits main memory into $m$ independent modules/banks ($M_0 \dots M_{m-1}$) so consecutive addresses reside in different banks (low-order interleaving), enabling parallel or pipelined multi-word transfers to cache.

**Virtual Memory & TLB Effective Access Time (EMAT):**
A **TLB (Translation Lookaside Buffer)** caches recent page-table entries. Given TLB hit ratio $h$, TLB access time $t_{TLB}$, and main memory access time $t_m$:
$$\text{EMAT} = h(t_{TLB} + t_m) + (1 - h)(t_{TLB} + 2t_m) = t_{TLB} + (2 - h)t_m$$
*(OS memory allocation can be **contiguous**—fixed/variable partitions causing external fragmentation—or **non-contiguous**—paging/segmentation eliminating external fragmentation.)*

### Hinglish
Memory Interleaving matlab ek hi RAM ko multiple banks mein baant dena taaki CPU ek saath parallel words utha sake! Aur TLB wale EMAT numerical ka shortcut formula: **$\text{EMAT} = t_{TLB} + (2 - h) \cdot t_{mem}$** — hit pe 1 memory access, miss pe 2 memory access (ek page table ke liye, ek data ke liye)!

### Exam answer
**1. Memory Hierarchy:** Registers (fastest, smallest, costliest) $\to$ Cache (SRAM) $\to$ Main Memory (DRAM) $\to$ Disk (slowest, largest, cheapest). Cache is kept much smaller than main memory due to high SRAM cost per bit, chip area constraints, and fast address-decode timing.

**2. Memory Interleaving:** Distributes consecutive memory words across $2^k$ independent banks using the lowest $k$ address bits as the bank selector, allowing concurrent access to multiple words per bus cycle.

**3. TLB EMAT Example:** Given $t_m = 400\ \mu\text{s}$, $t_{TLB} = 50\ \mu\text{s}$, hit ratio $h = 0.90$:
$$\text{EMAT} = 0.90(50 + 400) + 0.10(50 + 400 + 400) = 405 + 85 = \boxed{490\ \mu\text{s}}$$

## t-cache-map | Cache memory, block/cache size & mapping functions | sims: cache?map=direct&lines=4&ways=2&refs=0,4,8,0 ; cache?map=assoc&lines=4&ways=2&refs=0,4,8,0 ; cache?map=set&lines=4&ways=2&refs=0,4,8,0
**Cache Memory** is a small, high-speed SRAM buffer between CPU and main DRAM. On a memory read: **Cache Hit** returns data immediately; **Cache Miss** fetches the entire **block (line)** from DRAM into cache.
- **Cache Size vs. Block Size:** Larger blocks exploit spatial locality and reduce compulsory misses, but too-large blocks leave fewer lines, increasing conflict misses and miss penalty.

**Three Cache Mapping Functions** (for $N$-bit physical address, block size $2^b$, $2^L$ cache lines):
1. **Direct Mapping:** Block $j$ maps to unique cache line $j \bmod 2^L$.
   Address splits into `[ Tag | Line Index (L bits) | Word Offset (b bits) ]`. Simple hardware, but high conflict misses.
2. **Fully Associative Mapping:** Any main memory block can sit in **any** cache line.
   Address splits into `[ Tag (N-b bits) | Word Offset (b bits) ]`. Zero conflict misses, but requires expensive parallel tag comparators for every line.
3. **$k$-Way Set-Associative Mapping:** Cache has $S = 2^L / k$ sets of $k$ lines each; block $j$ maps to set $j \bmod S$.
   Address splits into `[ Tag | Set Index (log2 S bits) | Word Offset (b bits) ]`. Balances cost and hit rate.

### Hinglish
Cache address breakdown ke teen parts rat lo: **Direct** = `[Tag | Line | Offset]`, **Associative** = `[Tag | Offset]` (Line field gayab!), **Set-Associative** = `[Tag | Set | Offset]`. Aur **Tag Directory Size** = `Total Cache Lines × Tag Bits`!

### Exam answer
**Cache Mapping Comparison & Address Format:**
- **Direct:** `Line = (Block Addr) mod (Num Lines)`. Needs 1 comparator.
- **Fully Associative:** Any block in any line. Needs $2^L$ comparators.
- **$k$-Way Set Associative:** `Set = (Block Addr) mod (Num Sets)` where $\text{Num Sets} = \frac{\text{Lines}}{k}$. Needs $k$ comparators.

**Worked Example:** Direct-mapped cache $= 16\text{ KB}$, block size $= 256\text{ B}$, main memory $= 128\text{ KB}$.
1. Address bits $= \log_2(128\text{ KB}) = \log_2(2^{17}) = 17\text{ bits}$.
2. Block offset $= \log_2(256) = 8\text{ bits}$.
3. Number of lines $= \frac{16\text{ KB}}{256\text{ B}} = \frac{2^{14}}{2^8} = 2^6 = 64\text{ lines} \implies \text{Line index} = 6\text{ bits}$.
4. Tag bits $= 17 - 6 - 8 = \boxed{3\text{ bits}}$.
5. Tag directory size $= 64 \times 3\text{ bits} = \boxed{192\text{ bits}} = 24\text{ bytes}$.

## t-cache-pol | Cache replacement algorithms & write policies | sims: cache?map=set&lines=4&ways=2&refs=0,4,8,0,4,1,5,0&repl=LRU&label=2-way%20set%20(LRU) ; cache?map=set&lines=4&ways=2&refs=0,4,8,0,4,1,5,0&repl=FIFO&label=2-way%20set%20(FIFO)
**Replacement Algorithms** (needed in associative and set-associative caches when a line/set is full):
1. **LRU (Least Recently Used):** Evicts the line untouched for the longest time. High hit rate (exploits temporal locality), needs recency bits.
2. **FIFO (First-In First-Out):** Evicts the oldest loaded block regardless of recent accesses. Simple queue, can suffer Belady's anomaly.
3. **Random:** Picks a victim line pseudo-randomly; zero tracking hardware, slightly lower hit rate.
4. **LFU (Least Frequently Used):** Evicts the block with the fewest accesses.

**Write Policies** (keeping cache and main memory consistent on CPU writes):
- **Write-Through:** Every write updates **both** cache and main memory simultaneously. Simple and always consistent, but consumes high memory bus bandwidth (mitigated by a write buffer).
- **Write-Back:** Writes update **only the cache** and set a **Dirty Bit (`D = 1`)**. Main memory is updated only when the dirty block is evicted. Fast writes and low bus traffic, at the cost of extra dirty-bit logic.
- *(On a write miss: **Write-Allocate** loads the block into cache first; **No-Write-Allocate** writes directly to RAM.)*

### Hinglish
Replacement mein **LRU** sabse popular hai (jo sabse zyada der se use nahi hua usko bahar karo). Aur Write policies mein: **Write-Through** = cache aur RAM dono saath mein update (slow par safe), **Write-Back** = sirf cache update + Dirty bit `1` set kar do, RAM mein baad mein likhenge!

### Exam answer
**1. Cache Replacement Algorithms:**
- **LRU:** Replaces the block unreferenced for the longest time; best practical hit ratio.
- **FIFO:** Replaces the earliest loaded block using a simple circular pointer.
- **Random / LFU:** Random picks arbitrarily (low overhead); LFU evicts lowest reference count.

**2. Write Policies:**
| Policy | On Cache Hit | On Eviction | Pros & Cons |
|---|---|---|---|
| **Write-Through** | Updates Cache + Main RAM | Direct overwrite | Always consistent; high bus traffic |
| **Write-Back** | Updates Cache only (`Dirty=1`) | Writes back to RAM if `Dirty=1` | Fast, low bus traffic; needs dirty bit |
