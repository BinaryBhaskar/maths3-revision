> **How these notes are prioritised:** class notes ≈ past papers ≫ syllabus. Every topic opens with whether it was taught in class, left for self-study or not taught, plus the marks it has carried in past papers. "From class" sections add the worked examples done in lectures.

# Unit 1 | Fundamentals of Digital systems and logic families

## t-gates | Digital signals, logic gates & universal gates | sims: logic?e=x'y+xy'+xz'&e2=(x^y)+xz'&label=Σ(2,3,4,5,6)%20=%20(x⊕y)%20+%20xz'%20(class) ; universal?fam=NAND&gate=XOR&a=1&b=0 ; universal?fam=NOR&gate=AND&a=1&b=1 ; universal?fam=NAND&gate=OR&a=0&b=1 ; universal?fam=NOR&gate=XNOR&a=0&b=0
> **Priority:** **Taught in class** · 13 marks across past papers

Digital systems process discrete **digital signals** representing two binary logic levels: HIGH (`1`, typically $+5\text{ V}$ or $+3.3\text{ V}$) and LOW (`0`, $0\text{ V}$). Unlike analog signals, which vary continuously, digital circuits offer high noise immunity, easy storage, and programmable operation.

Basic logic gates implement Boolean operations:
- **NOT (Inverter, IC 7404):** $Y = A'$. Output is the complement of input.
- **AND (IC 7408):** $Y = A \cdot B$. Output is `1` only when all inputs are `1`.
- **OR (IC 7432):** $Y = A + B$. Output is `1` when at least one input is `1`.
- **XOR (IC 7486):** $Y = A \oplus B = A'B + AB'$. Output is `1` when inputs differ (odd-parity detector).
- **XNOR:** $Y = (A \oplus B)' = AB + A'B'$. Equivalence gate; output is `1` when inputs are equal.

**Universal Gates (NAND IC 7400, NOR IC 7402):** Any Boolean function or basic gate can be built using only NAND gates or only NOR gates, reducing IC inventory in hardware design.

| Gate | Equation | NAND-only count | NOR-only count |
|---|---|---|---|
| NOT | $A'$ | 1 | 1 |
| AND | $AB$ | 2 | 3 |
| OR | $A+B$ | 3 | 2 |
| XOR | $A\oplus B$ | 4 | 5 |

**NAND Implementation Rule:** Express the function in SOP form, draw AND-OR logic, and replace every AND and OR gate with a NAND gate (add a 1-input NAND inverter for any single literal going directly into the final OR level).

#### Every gate from NAND only
A NAND with both inputs tied together is a NOT gate: $(A \cdot A)' = A'$. With that inverter and De Morgan's law, a NAND gate can be made into any other gate.

| Gate | NAND gates | How |
|---|---|---|
| NOT | 1 | inputs tied |
| AND | 2 | NAND + inverter |
| OR | 3 | invert A and B, then NAND: $(A'B')' = A + B$ |
| NOR | 4 | OR + inverter |
| XOR | 4 | $G_1 = (AB)'$, then $(A G_1)'$ and $(B G_1)'$, then NAND them |
| XNOR | 5 | XOR + inverter |

**NOT from NAND (1 gate): tie both inputs together**

```text fig=univ img=de/img/nand-not.webp
G1 = NAND(A, A) = (A·A)' = A'
```

**AND from NAND (2 gates): NAND, then a NAND inverter**

```text fig=univ img=de/img/nand-and.webp
G1 = NAND(A, B) = (AB)'
G2 = NAND(G1, G1) = ((AB)')' = AB
```

**OR from NAND (3 gates): invert each input, then NAND (De Morgan)**

```text fig=univ img=de/img/nand-or.webp
G1 = NAND(A, A) = A'
G2 = NAND(B, B) = B'
G3 = NAND(G1, G2) = (A'·B')' = A + B
```

**NOR from NAND (4 gates): OR, then a NAND inverter**

```text fig=univ
G1 = NAND(A, A) = A'
G2 = NAND(B, B) = B'
G3 = NAND(G1, G2) = A + B
G4 = NAND(G3, G3) = (A + B)'
```

**XOR from NAND (4 gates)**

```text fig=univ
G1 = NAND(A, B) = (AB)'
G2 = NAND(A, G1) = (A·(AB)')'
G3 = NAND(G1, B) = (B·(AB)')'
G4 = NAND(G2, G3) = A(AB)' + B(AB)' = AB' + A'B = A ⊕ B
```

**XNOR from NAND (5 gates): XOR, then a NAND inverter**

```text fig=univ
G1 = NAND(A, B) = (AB)'
G2 = NAND(A, G1)
G3 = NAND(G1, B)
G4 = NAND(G2, G3) = A ⊕ B
G5 = NAND(G4, G4) = (A ⊕ B)'
```

#### Every gate from NOR only
The dual: a NOR with both inputs tied is a NOT gate, $(A + A)' = A'$. Swap the roles of AND and OR in every NAND circuit.

| Gate | NOR gates | How |
|---|---|---|
| NOT | 1 | inputs tied |
| OR | 2 | NOR + inverter |
| AND | 3 | invert A and B, then NOR: $(A' + B')' = AB$ |
| NAND | 4 | AND + inverter |
| XNOR | 4 | $G_1 = (A + B)'$, then $(A + G_1)'$ and $(B + G_1)'$, then NOR them |
| XOR | 5 | XNOR + inverter |

**NOT from NOR (1 gate): tie both inputs together**

```text fig=univ img=de/img/nor-not.webp
G1 = NOR(A, A) = (A + A)' = A'
```

**OR from NOR (2 gates): NOR, then a NOR inverter**

```text fig=univ img=de/img/nor-or.webp
G1 = NOR(A, B) = (A + B)'
G2 = NOR(G1, G1) = ((A + B)')' = A + B
```

**AND from NOR (3 gates): invert each input, then NOR (De Morgan)**

```text fig=univ img=de/img/nor-and.webp
G1 = NOR(A, A) = A'
G2 = NOR(B, B) = B'
G3 = NOR(G1, G2) = (A' + B')' = AB
```

**NAND from NOR (4 gates): AND, then a NOR inverter**

```text fig=univ
G1 = NOR(A, A) = A'
G2 = NOR(B, B) = B'
G3 = NOR(G1, G2) = AB
G4 = NOR(G3, G3) = (AB)'
```

**XNOR from NOR (4 gates)**

```text fig=univ
G1 = NOR(A, B) = (A + B)'
G2 = NOR(A, G1) = (A + (A + B)')'
G3 = NOR(G1, B) = (B + (A + B)')'
G4 = NOR(G2, G3) = AB + A'B' = (A ⊕ B)'
```

**XOR from NOR (5 gates): XNOR, then a NOR inverter**

```text fig=univ
G1 = NOR(A, B) = (A + B)'
G2 = NOR(A, G1)
G3 = NOR(G1, B)
G4 = NOR(G2, G3) = (A ⊕ B)'
G5 = NOR(G4, G4) = A ⊕ B
```

#### From class
- **Positive logic:** 0–1.5 V reads as `0`, 3.5–5 V reads as `1` (the band between is undefined). **Negative logic** swaps them: the lower voltage is `1`.
- **Buffer:** $Y = A$; it adds no logic, only drive. Every gate has a **propagation delay**: the output changes a little after the input.
- **Tri-state (controlled) buffer:** an enable input. Enabled → $Y = A$; disabled → output is **high-impedance (Z)**, as if disconnected, so many outputs can share one bus. **Active-high** enable works on `1`, **active-low** (bubble) on `0`; active-low is the common choice because it is easier to keep disabled.
- **De Morgan:** $(x+y)' = x'y'$ and $(xy)' = x'+y'$. **To convert a circuit to all-NAND,** go layer by layer: AND → NAND + inverter, OR → inverted inputs into a NAND, and two inverters in a row cancel. For all-NOR, use the dual.
- **Class assignment:** draw $F = xy'z + xz' + x'yz' + x'y$, simplify it, then build it with NOR gates only. (Minterms $\Sigma(2,3,4,5,6)$; it simplifies to $F = x'y + xy' + xz' = (x \oplus y) + xz'$. Then apply the NOR rules.)

### Hinglish
Universal gate matlab "sabka baap" — exam mein agar sirf NAND (7400) ya sirf NOR (7402) bola jaaye, toh bubble-pushing yaad rakho: AND+OR = NAND+NAND, aur OR+AND = NOR+NOR. XOR ke liye 4 NAND lagte hain aur 5 NOR, yeh MCQ mein seedha aata hai!

### Exam answer
**Definition:** Logic gates are electronic circuits that perform basic Boolean operations on binary inputs (`0` and `1`). **Universal gates** (NAND and NOR) can realize NOT, AND, OR, and any arbitrary combinational logic circuit without needing any other gate type.

**Truth Table of Basic & Universal Gates:**
| $A$ | $B$ | AND ($AB$) | OR ($A+B$) | NAND ($(AB)'$) | NOR ($(A+B)'$) | XOR ($A\oplus B$) |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

**NAND-only Implementation Steps (SOP to NAND-NAND):**
1. Simplify the Boolean expression into Sum of Products (SOP) form, e.g., $F = AB + CD$.
2. Apply double complement: $F = ((AB + CD)')' = ((AB)' \cdot (CD)')'$.
3. Level 1 computes $(AB)'$ and $(CD)'$ using 2-input NAND gates; Level 2 combines them with one 2-input NAND gate.

```text fig=de-nandnand
A --|‾‾\             
    |   )o--+        
B --|__/    |  |‾‾\  
            +--|   )o-- F = AB + CD
C --|‾‾\    |  |__/  
    |   )o--+        
D --|__/             
```

**Popular 74-series IC Gates:** 7400 (Quad 2-in NAND), 7402 (Quad 2-in NOR), 7404 (Hex Inverter), 7408 (Quad 2-in AND), 7432 (Quad 2-in OR), 7486 (Quad 2-in XOR).

## t-boolean | Boolean algebra, theorems & canonical forms | sims: logic?e=xy+x'y+xyz+xy'z&e2=y+xz&label=xy%20+%20x'y%20+%20xyz%20+%20xy'z%20=%20y%20+%20xz%20(class) ; logic?e=(x+y)(x+y')&e2=x&label=(x+y)(x+y')%20=%20x%20(class) ; logic?e=(x+y)(xy'+xz)(x'z+y')&e2=xy'&label=(x+y)(xy'+xz)(x'z+y')%20=%20xy'%20(class) ; logic?e=xy'+x'z'+xy'z+x'yz&e2=&label=xy'%20+%20x'z'%20+%20xy'z%20+%20x'yz%20→%20Σm%20and%20ΠM%20(class)
> **Priority:** **Taught in class** · 36 marks across past papers · high priority

Boolean algebra operates on the set $\{0, 1\}$ with operators $+$ (OR), $\cdot$ (AND), and $'$ (NOT). **Huntington's Postulates** define closure, identity ($A+0=A$, $A\cdot 1=A$), commutativity, distributivity ($A(B+C)=AB+AC$ and $A+BC=(A+B)(A+C)$), and complement ($A+A'=1$, $A\cdot A'=0$).

**Key Boolean Theorems:**
- Idempotent: $A + A = A$, $A \cdot A = A$
- Null / Dominance: $A + 1 = 1$, $A \cdot 0 = 0$
- Involution: $(A')' = A$
- Absorption: $A + AB = A$, $A(A+B) = A$, $A + A'B = A + B$
- Consensus: $AB + A'C + BC = AB + A'C$
- De Morgan's Laws: $(A+B)' = A'B'$ and $(AB)' = A' + B'$

**Duality Principle:** Every Boolean identity remains valid if we swap $+$ with $\cdot$ and $0$ with $1$ (keeping complements unchanged).

**Canonical Forms:**
- **Minterm ($m_i$):** A product term containing all $n$ variables (complemented if bit is `0`, uncomplemented if `1`). Sum of Minterms is **Canonical SOP**: $F = \sum m(\dots)$.
- **Maxterm ($M_i$):** A sum term containing all $n$ variables (uncomplemented if bit is `0`, complemented if bit is `1`). Product of Maxterms is **Canonical POS**: $F = \prod M(\dots)$.

To convert any expression to Canonical SOP, multiply each term by $(x + x')$ for every missing variable $x$.

#### From class: worked examples
- **Properties and postulates:** closure, identity ($x+0=x$, $x\cdot1=x$), commutative, associative, distributive in both forms, complement. Shown on a Venn diagram. **Theorems:** $x+x=x$, $x+1=1$, $(x')'=x$.
- $(x+y)(x+y') = x + yy' = x$
- $(x+y)(xy'+xz)(x'z+y')$: first $(x+y)(xy'+xz) = xy' + xz + xyz = xy' + xz$; then $(xy'+xz)(x'z+y') = xy' + xy'z = \mathbf{xy'}$
- $xy + x'y + xyz + xy'z = y + xy'z = \mathbf{y + xz}$ (using $A + A'B = A + B$)
- **Canonical SOP:** $z + x'y + x'y'z'$ → $z$ gives $m_1,m_3,m_5,m_7$, $x'y$ gives $m_2,m_3$, $x'y'z'$ gives $m_0$, so $F = \Sigma(0,1,2,3,5,7)$.
- **Trick case:** $(wxy)' + x' + y = w' + x' + y' + x' + y = 1$ (since $y + y' = 1$), so $F = \Sigma(0 \ldots 15)$.
- **Canonical POS:** $x'(y+z')(x+z)$: $x'$ gives $M_4,M_5,M_6,M_7$, $(y+z')$ gives $M_1,M_5$, $(x+z)$ gives $M_0,M_2$, so $F = \Pi(0,1,2,4,5,6,7) = m_3$.
- **SOP ↔ POS:** the missing indices swap over: $\Sigma(1,2,5,6) = \Pi(0,3,4,7)$. To get a POS from an SOP, write $F'$ from the 0s and complement it with De Morgan.

### Hinglish
De Morgan's law mein log hamesha galti karte hain: "Break the line, change the sign" — matlab $(AB)' = A' + B'$. Aur minterm vs maxterm mein ulta hota hai: minterm mein `1` = normal variable ($A$), maxterm mein `0` = normal variable ($A$).

### Exam answer
**Boolean Algebra Postulates & Theorems:**
1. **Identity:** $A + 0 = A$, $A \cdot 1 = A$
2. **Complement:** $A + A' = 1$, $A \cdot A' = 0$
3. **Commutative:** $A + B = B + A$, $AB = BA$
4. **Associative:** $(A+B)+C = A+(B+C)$, $(AB)C = A(BC)$
5. **Distributive:** $A(B+C) = AB + AC$, $A + BC = (A+B)(A+C)$
6. **Idempotent:** $A + A = A$, $AA = A$
7. **Absorption:** $A + AB = A$, $A(A+B) = A$
8. **De Morgan's Theorems:** $(A + B)' = A'B'$, $(AB)' = A' + B'$

**Example — Convert $F(A,B,C) = A + B'C$ to Sum of Minterms:**
1. Expand missing variables in $A$: $A(B+B')(C+C') = ABC + ABC' + AB'C + AB'C'$.
2. Expand missing variable in $B'C$: $(A+A')B'C = AB'C + A'B'C$.
3. Combine unique terms: $F = A'B'C + AB'C' + AB'C + ABC' + ABC = \sum m(1, 4, 5, 6, 7)$.

## t-numsys | Number systems, complements & binary arithmetic | sims: numsys?n=45.625&from=10
> **Priority:** **Self-study** (left for us to read) · but 34 marks across past papers · high priority

Positional number systems represent numbers using radix $r$: **Decimal** ($r=10$), **Binary** ($r=2$), **Octal** ($r=8$, 3-bit groups), and **Hexadecimal** ($r=16$, 4-bit groups, digits `0–9, A–F`).

**Conversions:**
- **Decimal to Base $r$:** Repeatedly divide the integer part by $r$ (read remainders bottom-to-top); repeatedly multiply the fractional part by $r$ (read carries top-to-bottom).
- **Base $r$ to Decimal:** Sum $\sum d_i \cdot r^i$.
- **Octal $\leftrightarrow$ Hexadecimal:** Convert via binary grouping (3 bits per octal digit, 4 bits per hex digit).

**Complements & Signed Binary:**
- **1's Complement:** Flip every bit (`0` $\leftrightarrow$ `1`). Has two zeros (`+0` and `-0`).
- **2's Complement:** Take 1's complement and add `1` (or copy bits from right up to first `1`, then flip remaining bits). Range for $n$ bits: $-2^{n-1}$ to $+(2^{n-1}-1)$.
- **Subtraction using 2's Complement ($A - B$):** Compute $A + (\text{2's comp of } B)$. If end-carry $= 1$, discard carry (result is positive). If end-carry $= 0$, result is negative in 2's complement form.

#### Class note
The teacher left number systems to self-study, but they carry 34 marks across past papers. Practise base conversions, 1's and 2's complement subtraction and BCD (for example $(27)_{10} = 11011_2 = 0010\ 0111_{BCD}$). The converter below lets you check your answers.

### Hinglish
2's complement nikalne ka fastest trick: right side se chalte jaao, pehle `1` tak sab same rakho, uske baad ke saare bits flip kar do! Aur Octal se Hex direct mat karo — pehle 3-bit binary banao, phir right se 4-bit group bana ke Hex likho, zero galti hogi.

### Exam answer
**Conversions Summary:**
- $(N)_{10} \to (N)_r$: Divide integer by $r$, collect remainders upwards; multiply fraction by $r$, collect carries downwards.
- $(N)_r \to (N)_{10}$: Positional expansion $\sum d_i r^i$.

**Worked Example:** Convert $(45.625)_{10}$ to binary, octal, and hexadecimal.
1. Integer $45 \div 2$: $22\text{ R}1$, $11\text{ R}0$, $5\text{ R}1$, $2\text{ R}1$, $1\text{ R}0$, $0\text{ R}1 \Rightarrow (101101)_2$.
2. Fraction $0.625 \times 2 = 1.25$ (1), $0.25 \times 2 = 0.50$ (0), $0.50 \times 2 = 1.00$ (1) $\Rightarrow (.101)_2$.
3. Binary: $(101101.101)_2$.
4. Octal (3-bit groups): $(101\ 101.101)_2 = (55.5)_8$.
5. Hex (4-bit groups): $(0010\ 1101.1010)_2 = (2\text{D}.\text{A})_{16}$.

**2's Complement Subtraction ($10 - 6$ in 4-bit or 5-bit signed):**
Using 5 bits: $+10 = 01010$, $+6 = 00110 \implies -6 = 11010$.
$01010 + 11010 = 1\ 00100$. Discard end-carry `1` $\implies 00100_2 = +4$.

### Code | Base conversion (Decimal to Binary, Octal, Hex)
```cpp
#include <iostream>
#include <string>
using namespace std;

string decToBase(int n, int base) {
    if (n == 0) return "0";
    const char digits[] = "0123456789ABCDEF";
    string res = "";
    while (n > 0) {
        res = digits[n % base] + res;
        n /= base;
    }
    return res;
}

int main() {
    int n;
    cout << "Enter a non-negative decimal integer: ";
    cin >> n;
    cout << "Binary: " << decToBase(n, 2) << endl;
    cout << "Octal:  " << decToBase(n, 8) << endl;
    cout << "Hex:    " << decToBase(n, 16) << endl;
    return 0;
}
```
```stdin
425
```

## t-codes | Binary codes & error detecting/correcting codes | sims: hamming?data=1011&flip=0&label=No%20error ; hamming?data=1011&flip=6&label=1-bit%20error%20(bit%206)
> **Priority:** **Self-study** · 4 marks across past papers · low priority

Binary codes encode decimal digits, characters, or control states using bit patterns:
- **BCD (8421 Code):** Weighted code representing each decimal digit (`0–9`) with 4 bits (`0000` to `1001`). Codes `1010–1111` are invalid. Two BCD digits pack into one 8-bit byte.
- **Excess-3 Code:** Unweighted, **self-complementing** code formed by adding `0011` ($3$) to each BCD digit (`9`'s complement is obtained by bitwise 1's complement).
- **Gray Code:** Unweighted, **unit-distance** code where consecutive values differ in only 1 bit, preventing glitches in shaft encoders and asynchronous transitions. Binary to Gray: $G_n = B_n$, $G_i = B_{i+1} \oplus B_i$.

**Error Detecting & Correcting Codes:**
- **Parity Bit:** Adds 1 bit so total `1`s are even (even parity) or odd (odd parity). Detects all single-bit errors; cannot correct them.
- **Hamming Code (Single-Error Correcting):** Places $r$ parity bits at powers of 2 ($1, 2, 4, 8, \dots$) satisfying $2^r \ge m + r + 1$ for $m$ data bits. At receiver, parity checks generate a syndrome word giving the exact 1-based bit position of a single error.

### Hinglish
Gray code aur Excess-3 dono unweighted hain, par Gray code mein har step pe sirf 1 bit change hoti hai (isliye K-map ke headers `00, 01, 11, 10` Gray code mein hote hain!). Hamming code mein parity bits hamesha $2^k$ positions (1, 2, 4, 8...) par baithte hain.

### Exam answer
**1. Binary Coded Decimal (BCD):**
Each decimal digit `0–9` is represented by its 4-bit binary equivalent. Example: $(59)_{10} = (0101\ 1001)_{\text{BCD}}$. Used in digital clocks, calculators, and 7-segment displays.

**2. Hamming Code (7,4) Construction for data `1011` ($m=4$):**
1. Find $r$: $2^r \ge 4 + r + 1 \implies r = 3$ (parity bits at positions $P_1, P_2, P_4$).
2. Layout (7 bits): `P1 P2 D3 P4 D5 D6 D7` = `P1 P2 1 P4 0 1 1`.
3. Even parity equations:
   - $P_1$ checks positions $1,3,5,7$: $P_1 \oplus 1 \oplus 0 \oplus 1 = 0 \implies P_1 = 0$.
   - $P_2$ checks positions $2,3,6,7$: $P_2 \oplus 1 \oplus 1 \oplus 1 = 0 \implies P_2 = 1$.
   - $P_4$ checks positions $4,5,6,7$: $P_4 \oplus 0 \oplus 1 \oplus 1 = 0 \implies P_4 = 0$.
4. Transmitted 7-bit Hamming word: `0110011`.

## t-families | Digital IC characteristics, logic families & tri-state | sims:
> **Priority:** **Self-study** · 3 marks across past papers · low priority

**IC Characteristics:**
- **Propagation Delay ($t_{pd}$):** Average time for input change to reach output, $\frac{t_{PHL} + t_{PLH}}{2}$ (ns).
- **Power Dissipation ($P_D$):** DC power consumed per gate (mW). **Figure of Merit** = $P_D \times t_{pd}$ (pJ; lower is better).
- **Fan-out:** Maximum standard gate inputs driven reliably by one output.
- **Noise Margin:** Maximum noise voltage tolerated without false switching ($V_{OH} - V_{IH}$ and $V_{IL} - V_{OL}$).

**Logic Families:**
- **TTL (74xx):** Uses BJTs with multi-emitter input transistors and totem-pole output. **Schottky TTL (74S / 74LS)** clamps the transistor base-collector junction with a Schottky diode to prevent saturation, cutting $t_{pd}$ sharply.
- **ECL (Emitter-Coupled Logic):** Non-saturated BJT logic; **fastest** family ($\sim 1\text{ ns}$), high power dissipation.
- **CMOS (4000 / 74HC):** Uses complementary NMOS and PMOS pairs. **Lowest static power dissipation**, high fan-out, high noise margin, smaller physical size.

**TTL–CMOS Interfacing:** TTL $V_{OH(\min)} = 2.4\text{ V}$ is below CMOS $V_{IH(\min)} = 3.5\text{ V}$ (at $5\text{ V}$), so add a pull-up resistor ($1\text{–}10\text{ k}\Omega$) at TTL output (or use `74HCT`). CMOS output can drive 1 standard TTL or several LS-TTL inputs directly.

**Tri-state Logic:** Adds an Enable (`EN`) control to provide three output states: `0`, `1`, and **High-Impedance (Hi-Z)**, allowing multiple devices to share a common data bus without bus contention.

### Hinglish
Exam ke 3 favourite MCQs yahin se aate hain: **Fastest** family = ECL, **Least power** = CMOS, aur TTL ko CMOS se jodne ke liye pull-up resistor lagta hai. Tri-state gate ka matlab teen outputs: `0`, `1`, aur `Hi-Z` (open circuit jaisa).

### Exam answer
**Comparison of Major Logic Families:**
| Parameter | Standard TTL | Schottky TTL (74LS) | CMOS (74HC) | ECL |
|---|---|---|---|---|
| Active device | BJT | Schottky BJT | MOSFET (NMOS+PMOS) | Differential BJT |
| Propagation delay | $10\text{ ns}$ | $3\text{–}9\text{ ns}$ | $8\text{–}50\text{ ns}$ | $1\text{–}2\text{ ns}$ (Fastest) |
| Power / gate | $10\text{ mW}$ | $2\text{ mW}$ | $\sim 0.01\text{ mW}$ (Least) | $25\text{–}40\text{ mW}$ |
| Fan-out | $10$ | $20$ | $>50$ | $25$ |
| Noise immunity | Moderate | Moderate | High | Low |

**Tri-state Buffer:**
```text fig=de-tristate
           EN
           |
IN ---|>---+--- OUT   (EN=1: OUT=IN; EN=0: OUT=Hi-Z)
```
Tri-state buffers isolate inactive outputs from a shared bus so only one driver controls the bus at a time.

# Unit 2 | Combinational Digital Circuits

## t-kmap | K-map simplification & don't-care conditions | sims: kmap?vars=3&m=0,3,6,7&d=&label=Σ(0,3,6,7),%203%20variables%20(class) ; kmap?vars=3&m=0,2,3,4,5&d=&label=Σ(0,2,3,4,5),%203%20variables%20(class) ; kmap?vars=4&m=0,2,4,5,7,9,11,14,15&d=&label=Σ(0,2,4,5,7,9,11,14,15)%20(class) ; kmap?vars=4&m=0,3,5,9,11,13,14&d=1,4,6,12&label=Σ(0,3,5,9,11,13,14)%20+%20d(1,4,6,12)%20(class) ; kmap?vars=4&m=0,2,4,6,8,10,12,14&d=1,5,15&label=all%20even%20cells%20+%20d(1,5,15)%20(class) ; kmap?vars=4&m=3,4,5,6,7,12,13&d=2,9,10&label=Σ(3,4,5,6,7,12,13)%20+%20d(2,9,10)
> **Priority:** **Taught in class** · 39 marks across past papers · high priority

A **Karnaugh Map (K-map)** is a graphical truth table arranged in Gray code order (`00, 01, 11, 10`) so physically adjacent cells (including wrap-around edges and corners) differ by exactly one variable. For $n$ variables, a K-map has $2^n$ cells.

**Grouping Rules (SOP minimization):**
- Group adjacent `1`s in powers of 2 ($8, 4, 2, 1$). Always form the largest possible groups first.
- Every `1` must belong to at least one group; overlapping is allowed if it yields larger groups.
- In a 4-variable K-map: a **pair** (2 cells) eliminates 1 variable (3-var term), a **quad** (4 cells) eliminates 2 variables (2-var term), and an **octet** (8 cells) eliminates 3 variables (single-var term).

**Don't-Care Conditions ($d$):** Input combinations that never occur (e.g. `1010–1111` in BCD) or whose output does not matter are marked `X` in the K-map. Treat `X` as `1` only when it helps form a larger group of `1`s; otherwise treat `X` as `0`.

#### From class: worked examples
- **Rule from class:** number of groups + number of single 1s = number of terms. A 3-variable map wraps like a cylinder; a 4-variable map wraps on all four edges, corners included.
- $\Sigma(0,3,6,7)$ (3 variables): $F = x'y'z' + yz + xy$.
- $xy' + x'z' + xy'z + x'yz = \Sigma(0,2,3,4,5)$ → $F = x'y + xy' + x'z'$.
- $\Sigma(0,2,4,5,7,9,11,14,15)$ (4 variables $wxyz$): essential groups $w'x'z'$ ($m_0,m_2$), $wxy$ ($m_{14},m_{15}$) and $wx'z$ ($m_9,m_{11}$), then $w'xy' + w'xz$ for $m_4,m_5,m_7$. $F = w'x'z' + wxy + wx'z + w'xy' + w'xz$.
- **With don't-cares:** $F = \Sigma(0,3,5,9,11,13,14)$, $d = \Sigma(1,4,6,12)$ → $F = w'y' + x'z + xz' + y'z$.
- $F = \Sigma(0,2,4,6,8,10,12,14)$, $d = \Sigma(1,5,15)$: all the even cells make one octet, so $F = z'$ (no don't-care is needed).
- **5-variable K-map:** two 4×4 maps, one for $A=0$ and one for $A=1$. A cell is also adjacent to the same cell in the other map. Beyond 5 variables, use the QM method instead.

**In the class notes:**

```notes img=de/img/kmap-3var.webp
3-variable K-maps: grouping the 1s, and why the second answer is the better option (fewer AND gates).
```

```notes img=de/img/kmap-4var.webp
4-variable map with its minterm cells, then $F(W,X,Y,Z)=\Sigma(0,2,4,5,7,9,11,14,15)$ grouped and simplified.
```

### Hinglish
K-map mein `00, 01, 11, 10` ka order bhoolna mat — `10` ke baad `11` nahi, pehle `11` phir `10`! Aur `X` (don't care) ko zabardasti cover nahi karna hai; sirf tab lo jab woh kisi `1` ka group bada kar raha ho.

### Exam answer
**Don't-Care Condition:** A minterm marked `X` (or `d`) whose output value can be chosen as either `0` or `1` to maximize grouping size and minimize gate count.

**Worked Example:** Simplify $F(A,B,C,D) = \sum m(3,4,5,6,7,12,13)$ with $d(A,B,C,D) = \sum m(2,9,10)$.

```text fig=de-kmap
         CD
AB \   00  01  11  10
00 |   0   0   1   X
01 |   1   1   1   1
11 |   1   1   0   0
10 |   0   X   0   X
```
1. **Quad 1** `(4,5,6,7)` $\to A'B$? Check `12,13` too: **Quad** `(4,5,12,13)` gives $BC'$, and **Quad** `(4,5,6,7)` leaves `3` uncovered. Actually, **Quad** `(4,5,12,13)` $= BC'$ covers `4,5,12,13`.
2. **Quad 2** `(2,3,6,7)` (using $d_2 = X$) $= A'C$ covers `3,6,7`.
3. Every `1` (`3,4,5,6,7,12,13`) is now covered!
4. Simplified expression: $F = A'C + BC'$.

## t-qm | Quine-McCluskey (QM) tabulation method | sims:
> **Priority:** **Taught in class** (one full example) · 3 marks across past papers

When the number of variables exceeds 4 or 5, visual K-maps become error-prone. The **Quine-McCluskey (QM) tabulation method** is a systematic, algorithmic procedure to find all **Prime Implicants (PIs)** and select a minimal cover.

**Steps:**
1. List all minterms (and don't-cares) in binary and group them by the number of `1`s (index 0, 1, 2, ...).
2. Compare minterms in adjacent groups differing in exactly 1 bit position; combine them into a term with a `-` (dash) at the differing bit. Check off combined terms.
3. Repeat combining pairs of terms that have `-` in the same position and differ in 1 bit, until no further combinations are possible. All unchecked terms are **Prime Implicants**.
4. Build a **Prime Implicant Chart** with required minterms as columns (exclude don't-cares) and PIs as rows. Identify **Essential Prime Implicants (EPIs)** (columns with a single `X`), then cover remaining columns minimally.

#### From class: worked example
$F = \Sigma(0,1,2,8,10,11,14,15)$. Group the minterms by their number of 1s, combine terms that differ in one bit (marking the bit `-`), and repeat until nothing combines. Then pick the essential prime implicants from the chart: $F = w'x'y' + x'z' + wy$.

**In the class notes:**

```notes img=de/img/qm.webp
QM table for $\Sigma(0,1,2,8,10,11,14,15)$: group by number of 1s, then merge pairs that differ in one bit.
```

### Hinglish
QM method exam mein aaye toh tabular columns saaf-saaf banana aur har combined term pe tick ($\checkmark$) zaroor lagana — jo bina tick ke bache, wahi Prime Implicants hain! Don't-cares ko Step 1–3 mein lena hai, par Step 4 ke PI chart columns mein nahi rakhna hai.

### Exam answer
**Example:** Simplify $F(w,x,y,z) = \sum m(0,1,3,7,8,9,11,15)$ using QM method.

**Step 1 & 2 (Grouping & Column II / III):**
| Group | Minterms | Binary | Col II (1-dash) | Col III (2-dashes) |
|---|---|---|---|---|
| 0 | 0 | `0000` $\checkmark$ | `(0,1) 000-` $\checkmark$ | `(0,1,8,9) -00-` ($x'y'$) |
| 1 | 1, 8 | `0001` $\checkmark$, `1000` $\checkmark$ | `(0,8) -000` $\checkmark$ | `(1,3,9,11) -0-1` ($x'z$) |
| 2 | 3, 9 | `0011` $\checkmark$, `1001` $\checkmark$ | `(1,3) 00-1` $\checkmark$, `(1,9) -001` $\checkmark$, `(8,9) 100-` $\checkmark$ | `(3,7,11,15) --11` ($yz$) |
| 3 | 7, 11 | `0111` $\checkmark$, `1011` $\checkmark$ | `(3,7) 0-11` $\checkmark$, `(3,11) -011` $\checkmark$, `(9,11) 10-1` $\checkmark$ | |
| 4 | 15 | `1111` $\checkmark$ | `(7,15) -111` $\checkmark$, `(11,15) 1-11` $\checkmark$ | |

**Step 3 (Prime Implicant Chart):**
| PI | Term | 0 | 1 | 3 | 7 | 8 | 9 | 11 | 15 |
|---|---|---|---|---|---|---|---|---|---|
| `-00-` | $x'y'$ | X | X | | | X | X | | |
| `-0-1` | $x'z$ | | X | X | | | X | X | |
| `--11` | $yz$ | | | X | X | | | X | X |

Columns `0, 8` are covered only by $x'y'$ (EPI), and `7, 15` only by $yz$ (EPI). Together $x'y'$ and $yz$ cover all minterms!
**Result:** $F(w,x,y,z) = x'y' + yz$.

## t-adders | Adders, subtractors, carry propagation & ALU | sims: adder?kind=half&a=1&b=1&cin=0 ; adder?kind=full&a=1&b=0&cin=1 ; adder?kind=fullsub&a=0&b=1&cin=1 ; adder?kind=ripple&a=1011&b=0110&cin=0 ; adder?kind=cla&a=1011&b=0110&cin=0&label=carry%20look-ahead%20C1–C4%20(class) ; adder?kind=sub&a=1011&b=0110&cin=0 ; adder?kind=bcd&a=7&b=8&cin=0 ; adder?kind=bcd&a=4&b=3&cin=0
> **Priority:** **Taught in class** · 47 marks across past papers · top priority

**Combinational Design Procedure:** (1) State problem & identify inputs/outputs, (2) Build truth table, (3) Simplify output functions via K-map, (4) Draw logic diagram.

- **Half Adder (HA):** Adds 2 bits ($A, B$). $S = A \oplus B$, $C = AB$.
- **Full Adder (FA):** Adds 3 bits ($A, B, C_{in}$). $S = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$. Built using two Half Adders + one OR gate.
- **Half Subtractor:** $D = A \oplus B$, $B_{out} = A'B$. **Full Subtractor:** $D = A \oplus B \oplus B_{in}$, $B_{out} = A'B + B_{in}(A \oplus B)'$.
- **4-bit Binary Parallel Adder (Ripple Carry Adder):** Cascades 4 Full Adders ($FA_0$–$FA_3$). For subtraction ($A - B$), add XOR gates on $B_i$ with control $M$: when $M=1$, $B_i \oplus 1 = B_i'$ and $C_0 = 1$, computing $A + B' + 1 = A - B$.
- **Carry Propagation & Look-Ahead Adder (CLA):** In a ripple-carry adder, total delay is $n \cdot t_{FA}$ because each stage waits for the previous carry. A **CLA** computes carries in parallel using $G_i = A_i B_i$ (generate) and $P_i = A_i \oplus B_i$ (propagate): $C_{i+1} = G_i + P_i C_i$, reducing delay to $O(1)$ gate levels.
- **BCD Adder:** Adds two 4-bit BCD digits. If binary sum $> 9$ ($1001$) or $C_{out} = 1$, detected by $K = C_{out} + S_8 S_4 + S_8 S_2$, add `0110` ($6$) using a second 4-bit adder.
- **Serial Adder:** Adds bits sequentially using one Full Adder, two shift registers, and a D flip-flop for carry storage.
- **Elementary ALU (e.g., 74181):** Combines arithmetic (add, subtract, increment) and logic (AND, OR, XOR, NOT) units selected by mode $M$ and function select lines $S_1 S_0$ via multiplexers.

#### From class
- **Design steps:** (1) state the problem, (2) name the inputs and outputs, (3) truth table, (4) K-map each output, (5) write the expressions, (6) draw the circuit. **Analysis** goes the other way: label every gate output ($L_{11}, L_{12}, \ldots$ level by level) and write each one in terms of the inputs until you reach $F$.
- **Full adder = two half adders + OR:** $S = (A\oplus B)\oplus C_{in}$, $C_{out} = (A\oplus B)C_{in} + AB$.
- **Assignment: full subtractor:** $D = A\oplus B\oplus B_{in}$, $B_{out} = A'B + A'B_{in} + BB_{in}$.
- **4-bit parallel adder:** four FAs; each carry-out feeds the next carry-in. All bits are added at the same time ("parallel").
- **Carry look-ahead** with $P_i = A_i \oplus B_i$, $G_i = A_iB_i$ and $S_i = P_i \oplus C_i$:
  - $C_1 = G_0 + P_0C_0$
  - $C_2 = G_1 + P_1G_0 + P_1P_0C_0$
  - $C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0C_0$
  - $C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0$
- **BCD adder:** add the two digits in binary ($K\,Z_8Z_4Z_2Z_1$). If $C = K + Z_8Z_4 + Z_8Z_2 = 1$, add `0110` and that $C$ is the decimal carry.

**In the class notes:**

```notes img=de/img/half-adder.webp fig=de-ha
Half adder: $S = A\oplus B$ (XOR), $C = AB$ (AND).
```

```notes img=de/img/parallel-adder.webp fig=de-padd
4-bit binary parallel adder: four full adders, each carry feeds the next.
```

```notes img=de/img/cla-cell.webp
One carry look-ahead cell: $P_i = A_i\oplus B_i$, $G_i = A_iB_i$, $S_i = P_i\oplus C_i$.
```

```notes img=de/img/cla.webp fig=de-cla
Look-ahead carry circuit: $C_1$ to $C_4$ straight from the $P$s and $G$s.
```

```notes img=de/img/bcd-adder.webp fig=de-bcd
BCD adder: a second 4-bit adder adds `0110` when $C = K + Z_8Z_4 + Z_8Z_2 = 1$.
```

### Hinglish
Full Adder mein 2 Half Adder + 1 OR gate lagta hai, yeh yaad rakho! Aur Ripple Carry Adder slow hota hai kyunki carry ek-ek karke aage badhti hai — isi ko fast karne ke liye Carry Look-Ahead Adder ($G_i = A_i B_i$, $P_i = A_i \oplus B_i$) aata hai.

### Exam answer
**Full Adder Design:**
Adds three bits $A, B, C_{in}$ to produce Sum ($S$) and Carry ($C_{out}$).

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

Equations: $S = A \oplus B \oplus C_{in}$, $C_{out} = AB + BC_{in} + AC_{in} = AB + C_{in}(A \oplus B)$.

```text fig=de-fa2ha img=de/img/fa-2ha.webp
A ---+---[HA 1]--- S1 ---[HA 2]--- S
B ---+      |              |
            C1 ---+   Cin -+
                  |        C2
                  +--[OR]--+--- Cout
```

**Carry Look-Ahead Concept:** Define $P_i = A_i \oplus B_i$ and $G_i = A_i B_i$. Then:
$C_1 = G_0 + P_0 C_0$, $C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$, $C_3 = G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0$. All carries evaluate in just 2 gate levels regardless of bit width.

## t-mux-dec | Multiplexers, demultiplexers, decoders & encoders | sims: comb?kind=mux&x=0110&s=10 ; comb?kind=demux&x=1&s=101 ; comb?kind=decoder&x=101&s=1 ; comb?kind=encoder&x=5&s=
> **Priority:** **Taught in class** · 21 marks across past papers

- **Multiplexer (MUX — Data Selector):** A $2^n \times 1$ MUX selects one of $2^n$ input lines ($I_0 \dots I_{2^n-1}$) onto a single output $Y$ using $n$ select lines ($S_{n-1} \dots S_0$). E.g., 4:1 MUX: $Y = S_1'S_0'I_0 + S_1'S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$. Used for parallel-to-serial conversion, data routing, and Boolean function realization (IC 74151 / 74153).
- **Demultiplexer (DEMUX):** $1 \times 2^n$ circuit routing 1 data input to one of $2^n$ outputs selected by $n$ lines (serial-to-parallel conversion).
- **Decoder:** Converts an $n$-bit binary input into at most $2^n$ unique active output lines (each output corresponds to one minterm). With an Enable pin, a $n \times 2^n$ decoder acts as a $1 \times 2^n$ DEMUX. Popular IC: 74138 (3:8 decoder).
- **Encoder & Priority Encoder:** Converts $2^n$ input lines into an $n$-bit binary code. A **Priority Encoder** (e.g., 74148) resolves simultaneous active inputs by outputting the code of the highest-priority input, plus a Valid (`V`) bit.

#### From class
- **Decoder:** small information to big information, $n$ inputs to $2^n$ outputs. **3×8 decoder:** exactly one output $D_i = 1$ for input $i$. An **enable / chip select** turns it on (active-high or active-low).
- **DEMUX 1×8:** one data line routed to one of 8 outputs by select lines $S_2S_1S_0$. It is a decoder whose enable is the data input.
- **Encoder 8×3** (the reverse): $Y_2 = D_4+D_5+D_6+D_7$, $Y_1 = D_2+D_3+D_6+D_7$, $Y_0 = D_1+D_3+D_5+D_7$.
- **MUX 4×1** (like picking a TV channel): $Y = S_1'S_0'I_0 + S_1'S_0I_1 + S_1S_0'I_2 + S_1S_0I_3$.

**In the class notes:**

```notes img=de/img/mux.webp fig=de-mux
4×1 MUX block: inputs $I_0$–$I_3$, two select lines, one output.
```

```notes img=de/img/decoder.webp fig=de-dec
3×8 decoder: block and full truth table (one output high per input combination).
```

```notes img=de/img/decoder-enable.webp
Decoder with an enable / chip-select input $E$.
```

```notes img=de/img/demux.webp fig=de-demux
DEMUX: the input $E$ goes to the output line chosen by $S_2S_1S_0$.
```

```notes img=de/img/encoder.webp fig=de-enc
8×3 encoder truth table: the reverse of the decoder.
```

### Hinglish
MUX = "Many to One" (data selector), DEMUX = "One to Many". Decoder mein input $n$ aur output $2^n$ (binary to minterm), jabki Encoder uska ulta ($2^n$ input, $n$ output)! Agar two 16:1 MUX se 32:1 MUX banana ho, toh ek extra select line ko Enable pe laga ke OR kar dete hain.

### Exam answer
**1. Multiplexer (4:1 MUX):**
- **Definition:** Combinational circuit that routes one of $2^n$ inputs to a single output under $n$ select lines.
- **Equation:** $Y = S_1'S_0'I_0 + S_1'S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$.
- **Applications:** Data routing, parallel-to-serial conversion, implementing combinational logic functions without external gates, ALU input selection.

**2. 3-to-8 Decoder & 8-to-3 Encoder:**
- **Decoder:** Takes 3 inputs $(A, B, C)$ and activates exactly one of 8 outputs $D_0 \dots D_7$ where $D_i = m_i$. Used in memory address decoding and instruction decoding.
- **Encoder:** Takes 8 mutually exclusive inputs $Y_0 \dots Y_7$ and outputs 3-bit code: $A_2 = Y_4+Y_5+Y_6+Y_7$, $A_1 = Y_2+Y_3+Y_6+Y_7$, $A_0 = Y_1+Y_3+Y_5+Y_7$.

## t-comp-code | Comparators, parity, code converters & display drivers | sims: comb?kind=comparator&x=1011&s=1001&label=4-bit%20comparator,%201011%20vs%201001%20(class) ; comb?kind=comparator&x=0110&s=0110&label=4-bit%20comparator,%20equal%20inputs ; comb?kind=xs3&x=0101&s=&label=BCD%200101%20→%20Excess-3%20(class)
> **Priority:** **Taught in class** (comparator, BCD→Excess-3); parity and display drivers were not · 17 marks across past papers

- **Magnitude Comparator:** Compares two $n$-bit numbers $A$ and $B$ and produces three outputs: $A>B$, $A=B$, and $A<B$. For 1-bit: $(A>B) = AB'$, $(A<B) = A'B$, $(A=B) = (A\oplus B)' = A'B'+AB$. A 4-bit comparator (IC 7485) compares from MSB ($A_3, B_3$) down to LSB: $(A=B) = x_3 x_2 x_1 x_0$ where $x_i = (A_i \oplus B_i)'$.
- **Parity Generator / Checker (IC 74180):** Uses XOR trees. Even parity bit $P = D_0 \oplus D_1 \oplus \dots \oplus D_{n-1}$. At the receiver, the same XOR tree outputs `0` if parity holds and `1` on a single-bit error.
- **Code Converters (BCD to Excess-3):** Adds `0011` to valid BCD (`0000–1001`); inputs `1010–1111` are don't-cares.
- **Display Driver (BCD to 7-Segment, IC 7447):** Decodes a 4-bit BCD digit (`0–9`) into 7 segment lines (`a–g`) to drive common-anode or common-cathode LED displays.

#### From class
- **4-bit comparator:** $x_i = A_iB_i + A_i'B_i'$ (XNOR, so 1 when the bits are equal).
  - $(A=B) = x_3x_2x_1x_0$
  - $(A>B) = A_3B_3' + x_3A_2B_2' + x_3x_2A_1B_1' + x_3x_2x_1A_0B_0'$
  - $(A<B)$ is the same with $A$ and $B$ swapped.
- **BCD → Excess-3 converter** (add 3). Inputs $ABCD$; 1010–1111 are don't-cares. The four K-maps give $w = A + BC + BD$, $x = B'C + B'D + BC'D'$, $y = CD + C'D'$, $z = D'$.

### Hinglish
Comparator mein $A=B$ check karne ke liye XNOR gate use hota hai, kyunki XNOR tabhi `1` deta hai jab dono bits barabar hon! Aur BCD to Excess-3 ke K-map mein 10 se 15 tak sab `X` (don't care) daalna mat bhoolna.

### Exam answer
**1. 2-bit / 4-bit Digital Magnitude Comparator:**
Let $x_i = A_i B_i + A_i' B_i'$ (true when $A_i = B_i$). For two 4-bit numbers $A=A_3 A_2 A_1 A_0$ and $B=B_3 B_2 B_1 B_0$:
- $(A = B) = x_3 x_2 x_1 x_0$
- $(A > B) = A_3 B_3' + x_3 A_2 B_2' + x_3 x_2 A_1 B_1' + x_3 x_2 x_1 A_0 B_0'$
- $(A < B) = A_3' B_3 + x_3 A_2' B_2 + x_3 x_2 A_1' B_1 + x_3 x_2 x_1 A_0' B_0$

**2. BCD to Excess-3 Code Converter:**
Inputs: $B_3 B_2 B_1 B_0$ (`0–9`, with `10–15` as don't-cares). Outputs: $E_3 E_2 E_1 E_0 = \text{BCD} + 3$.
Simplifying via 4-variable K-map gives:
- $E_0 = B_0'$
- $E_1 = B_1 \oplus B_0'$ (i.e. $B_1 B_0 + B_1' B_0'$)
- $E_2 = B_2 \oplus (B_1 + B_0)$
- $E_3 = B_3 + B_2(B_1 + B_0)$

# Unit 3 | Sequential circuits and systems

## t-flipflops | Latches, flip-flops & excitation tables | sims: flipflop?type=SR ; flipflop?type=JK ; flipflop?type=D ; flipflop?type=T
> **Priority:** **Taught in class** · 44 marks across past papers · top priority

A **1-bit memory (Bi-stable latch)** uses cross-coupled NOR or NAND gates with two stable states ($Q=0$ and $Q=1$). Latches are **level-triggered** (transparent while Enable is active), whereas **Flip-Flops** add a clock/edge detector and change state only on a **clock edge** (positive or negative), preventing timing races.

- **SR Flip-Flop:** Built by adding two 2-input AND gates before a NOR SR latch. $S=1, R=0 \to$ Set (`1`); $S=0, R=1 \to$ Reset (`0`); $S=0, R=0 \to$ Hold; $S=1, R=1 \to$ **Invalid/Forbidden**.
- **JK Flip-Flop:** Eliminates the $S=R=1$ invalid state by feeding $Q$ and $Q'$ back: $J=K=1$ **toggles** ($Q_{n+1} = Q_n'$). To avoid **race-around condition** (multiple toggles during a wide clock pulse when $J=K=1$), use **Master-Slave JK** or edge-triggered flip-flops.
- **D (Data/Delay) Flip-Flop:** $J=D, K=D'$ (or $S=D, R=D'$); $Q_{n+1} = D$. Used in registers and latches.
- **T (Toggle) Flip-Flop:** $J=K=T$; $Q_{n+1} = T \oplus Q_n$. Divides clock frequency by 2 when $T=1$.

**Excitation Table:** Lists the required inputs for a desired transition $Q_n \to Q_{n+1}$ (used in counter design).

#### From class
- **Combinational vs sequential:** a sequential circuit's output depends on the inputs *and* the stored past output (feedback), which is why it has memory.
- **SR latch from 2 NOR gates:** S=1 sets, R=1 resets, 00 holds. **S=R=1 is invalid**: both outputs go to 0, and when both inputs return to 0 the result is unpredictable.
- **Clocked SR:** S and R pass through AND gates with the clock, so the latch only listens while the clock is 1. Characteristic table: 00 → $Q_t$, 01 → 0, 10 → 1, 11 → indeterminate.
- **Edge triggering:** an **RC differentiator** (series C, R to ground) turns each clock pulse into a sharp positive spike at the rising edge and a negative spike at the falling edge, so the flip-flop changes only at an edge. A **latch** is level-triggered; a **flip-flop** is edge-triggered.
- **Preset / Clear:** asynchronous inputs that force $Q = 1$ or $Q = 0$ regardless of the clock.
- **D flip-flop:** one input; an inverter makes $R = S'$, so the invalid state cannot happen and $Q_{t+1} = D$. It is the 1-bit **memory element**, and registers are built from D flip-flops.
- **JK:** feeding $Q$ and $Q'$ back into the input gates makes J=K=1 **toggle** ($Q_{t+1} = Q_t'$) instead of being invalid. **T flip-flop:** JK with J and K tied together.
- **Master–slave:** two flip-flops; the master gets the clock and the slave gets the inverted clock. The master works in the first half of the pulse and the slave copies it in the second half.
- **Excitation tables** (what input causes $Q_t \to Q_{t+1}$):

| $Q_t \to Q_{t+1}$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

- **Assignment: characteristic equations from the K-map:** SR $Q_{t+1} = S + R'Q_t$ (with $SR = 0$), JK $Q_{t+1} = JQ_t' + K'Q_t$, D $Q_{t+1} = D$, T $Q_{t+1} = T \oplus Q_t$.

**In the class notes:**

```notes img=de/img/sr-nor.webp fig=de-ff-sr
Simplest flip-flop: SR latch from two cross-coupled NOR gates.
```

```notes img=de/img/rs-clocked.webp
Clocked RS flip-flop: AND gates let S and R in only while the clock is high.
```

```notes img=de/img/ff-preset-clear.webp
Clocked and edge-triggered flip-flops with preset and clear inputs.
```

```notes img=de/img/d-ff.webp fig=de-ff-d
D flip-flop: one input, so the invalid S = R = 1 case cannot happen.
```

```notes img=de/img/jk-ff.webp fig=de-ff-jk
JK flip-flop: Q and Q′ fed back so J = K = 1 toggles.
```

```notes img=de/img/t-ff.webp fig=de-ff-t
T (toggle) flip-flop: J and K tied together.
```

```notes img=de/img/master-slave.webp fig=de-ms
Master-slave flip-flop: the slave runs on the inverted clock.
```

### Hinglish
Characteristic table batata hai "Inputs diye hain, next state kya hogi?" aur Excitation table batata hai "$Q_n$ se $Q_{n+1}$ jaana hai, toh inputs kya dein?". JK mein `J=K=1` pe toggle hota hai, par agar clock pulse zyada der HIGH rahi toh race-around ho jaata hai — iska ilaaj hai Master-Slave ya Edge-triggering!

### Exam answer
**Characteristic & Excitation Tables of SR, JK, D, and T Flip-Flops:**

| $Q_n$ | $Q_{n+1}$ | $S$ | $R$ | $J$ | $K$ | $D$ | $T$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | X | 0 | X | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | X | 1 | 1 |
| 1 | 0 | 0 | 1 | X | 1 | 0 | 1 |
| 1 | 1 | X | 0 | X | 0 | 1 | 0 |

**Characteristic Equations:**
- SR: $Q_{n+1} = S + R'Q_n$ (with $SR=0$)
- JK: $Q_{n+1} = JQ_n' + K'Q_n$
- D: $Q_{n+1} = D$
- T: $Q_{n+1} = T \oplus Q_n$

**Master-Slave JK Flip-Flop:** Two clocked latches in series—Master receives `CLK`, Slave receives `CLK'`. Master samples $J, K$ when `CLK=1`, and Slave transfers Master's output to $Q$ when `CLK` goes `0`, eliminating race-around.

**Applications:** 1-bit binary storage, frequency division ($\div 2^n$), shift registers, counters, switch debouncing, and state machines.

## t-registers | Shift registers & serial data transfer | sims: shiftreg?kind=siso&data=1011 ; shiftreg?kind=sipo&data=1011 ; shiftreg?kind=piso&data=1011 ; shiftreg?kind=pipo&data=1011 ; shiftreg?kind=transfer&data=1011&label=serial%20transfer%20A%20→%20B%20(class)
> **Priority:** **Taught in class** · 8 marks across past papers

A **register** is a group of $n$ D flip-flops sharing a common clock to store an $n$-bit word. A **shift register** connects each flip-flop output to the next flip-flop's input so data shifts one bit per clock pulse.

**Four Modes of Shift Registers (e.g., IC 7495 / 74194 universal):**
1. **SISO (Serial-In Serial-Out):** Takes $n$ clocks to load and $n-1$ more clocks to read out. Used as a time-delay line.
2. **SIPO (Serial-In Parallel-Out):** Converts serial data (e.g., UART/communication line) to parallel bus data (**serial-to-parallel converter**).
3. **PISO (Parallel-In Serial-Out):** Loads $n$ bits in 1 clock using MUX/AND-OR gates (`SHIFT/LOAD'` control) and shifts them out serially (**parallel-to-serial converter**).
4. **PIPO (Parallel-In Parallel-Out):** Loads and reads all $n$ bits in 1 clock (buffer register).

**Serial Data Transfer between Registers:** To transfer an $n$-bit word from Register A to Register B using one wire, shift `SO` of A into `SI` of B for $n$ clock pulses (often feeding A's output back to A's input to preserve A's data).

**Sequence Generator:** Uses a shift register with feedback logic (e.g., LFSR with XOR feedback) to generate a desired periodic bit sequence.

#### From class
- **Register:** a group of flip-flops sharing one clock. All of them are the same type and from the same logic family.
- **Load / store:** *load* = memory → processor; *store* = processor → memory; *read/fetch* = the processor reads an instruction or data from memory.
- **Register with (parallel) load:** with Load = 1 each input $I_i$ is clocked into its flip-flop ($S = I\cdot\text{Load}$, $R = I'\cdot\text{Load}$). With Load = 0, $S = R = 0$ and the register holds its value.
- **Serial transfer A → B:** the clock is ANDed with a **Shift** control. While Shift = 1 (for $n$ pulses on an $n$-bit register), A's serial output enters B, and is also fed back into A so A keeps its data.
- **Four shift registers:** SISO, SIPO, PISO, PIPO. **PIPO is the fastest** because it needs only one clock cycle.

**In the class notes:**

```notes img=de/img/register.webp fig=de-reg
4-bit register: four flip-flops sharing one clock.
```

```notes img=de/img/register-load.webp
Register with load (controlled register).
```

```notes img=de/img/shift-regs.webp fig=de-shift
Shift registers: SISO, SIPO, PISO and PIPO.
```

### Hinglish
Char types yaad rakhna: SISO, SIPO, PISO, PIPO. Serial-to-parallel converter matlab SIPO, aur Parallel-to-serial matlab PISO. Serial transfer mein wire sirf 1 lagti hai par $n$ clock pulses kharch hote hain; parallel transfer mein $n$ wires lagti hain par 1 clock mein kaam khatam!

### Exam answer
**Serial Transfer Between Two 4-bit Registers (A $\to$ B):**
```text fig=de-transfer img=de/img/serial-transfer.webp
   +---> [ A3 A2 A1 A0 ] ---> [ B3 B2 B1 B0 ]
   |       (Reg A, SO)          (SI, Reg B)
   +-------+  (recirculate + common Shift CLK)
```
1. Both 4-bit shift registers A and B share a gated clock (`Shift Control AND CLK`).
2. When `Shift Control = 1`, each rising clock edge shifts `A0` into `B3` (serial input of B) and recirculates `A0` back into `A3` so Register A retains its original contents.
3. After exactly 4 clock pulses, all 4 bits of A have been copied into B.

**Applications of Shift Registers:** Serial-to-parallel & parallel-to-serial conversion, digital time delay, ring/Johnson counters, multiplication/division by 2, and pseudo-random sequence generation.

## t-counters | Ripple, synchronous, up-down & ring counters | sims: counter?kind=ripple&bits=4&mod=10&label=BCD%20(MOD-10)%20ripple%20counter%20(class) ; counter?kind=sync&bits=4&mod=0&label=4-bit%20synchronous%20up%20counter%20(class) ; counter?kind=down&bits=3&mod=0 ; counter?kind=ripple&bits=3&mod=0 ; counter?kind=ring&bits=3&mod=0 ; counter?kind=johnson&bits=3&mod=0
> **Priority:** **Taught in class** (ripple, BCD, synchronous up and up-down); ring/Johnson were not · 32 marks across past papers · high priority

A **counter** cycles through a predetermined sequence of states on clock pulses. An $n$-bit counter has at most $2^n$ states (**MOD-$2^n$**).

- **Ripple (Asynchronous) Counter:** Only the LSB flip-flop receives the external `CLK`; each subsequent flip-flop is clocked by the previous flip-flop's $Q$ (down-count on +ve edge / up-count on -ve edge) or $Q'$. Simple hardware, but cumulative propagation delay ($n \cdot t_{pd}$) causes decoding spikes and limits max clock frequency.
- **Synchronous Counter:** All flip-flops share the same external `CLK`, eliminating cumulative ripple delay. Combinational gates compute $J, K$ (or $T$) inputs from preceding outputs (e.g., $T_2 = Q_1 Q_0$).
- **Up-Down Counter:** Adds a mode line $M$: when $M=1$ (Up), next stage triggers on $Q$; when $M=0$ (Down), it triggers on $Q'$ (or via $M Q_i + M' Q_i'$ in synchronous design).
- **Ring Counter:** $n$-bit SIPO shift register with $Q_{n-1}$ fed back to $D_0$, initialized to `100...0`. Gives $n$ states (MOD-$n$).
- **Johnson (Twisted Ring) Counter:** Feeds $Q'_{n-1}$ back to $D_0$. Gives $2n$ glitch-free states (MOD-$2n$).
- **Special Counter ICs:** 7490 (Decade/MOD-10), 7493 (4-bit ripple), 74163 (4-bit synchronous).

#### From class
- **Counter:** counts clock pulses. A 4-bit counter needs 4 flip-flops (0000 → 1111). A clock going 1 → 0 is the **negative edge**.
- **Ripple (asynchronous) counter:** JK flip-flops with J=K=1. Only the first gets the clock; each next one is clocked by the previous $Q$. Each stage depends on the one before, so delays add up.
- **BCD (mod-10) ripple counter:** counts 0000 → 1001, then goes back to 0000 instead of reaching 1010 (feedback from $Q_8$ and $Q_2$ resets it).
- **Synchronous up counter (T flip-flops):** all flip-flops share the clock. $T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_0Q_1$, $T_3 = Q_0Q_1Q_2$ (a bit toggles when all lower bits are 1).
- **Up–down counter:** $T_i = \text{Up}\cdot(Q_0\cdots Q_{i-1}) + \text{Down}\cdot(Q_0'\cdots Q_{i-1}')$. Counting down, a bit toggles when all lower bits are 0 (0000 → 1111 → 1110 …).

**In the class notes:**

```notes img=de/img/updown-counter.webp fig=de-updown
Up-down counter.
```

### Hinglish
Ripple counter mein clock sirf pehle flip-flop ko milti hai (baaki peeche wale ke $Q$ se chalte hain — isliye delay badhta hai), jabki Synchronous counter mein sabko ek saath common clock milti hai! Ring counter mein $n$ states hoti hain, Johnson mein $2n$ states.

### Exam answer
**4-bit Synchronous Up-Counter Design (using T / JK flip-flops):**
1. Connect all `CLK` pins together to the external clock; set $J_0 = K_0 = 1$.
2. Excitation equations: $T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1 Q_0$, $T_3 = Q_2 Q_1 Q_0$.

```text fig=de-sync img=de/img/sync-counter.webp
  1 ----[T0 Q0]---+--[AND]--+--[T2 Q2]
          |       |         |
          +-[T1 Q1]+        +--[AND]--[T3 Q3]
                              (Q2.Q1.Q0)
  CLK --> all flip-flops simultaneously
```

**3-bit Asynchronous (Ripple) Up-Counter (negative-edge JK, $J=K=1$):**
```text fig=de-ripple img=de/img/ripple-counter.webp
CLK ---> [FF0 Q0] ---> [FF1 Q1] ---> [FF2 Q2]   (all J=K=1)
```
Count sequence: `000 -> 001 -> 010 -> 011 -> 100 -> 101 -> 110 -> 111 -> 000`.
**Counter Applications:** Frequency division, digital clocks/timers, event counting, waveform generation, and analog-to-digital conversion.

# Unit 4 | A/D and D/A converters

## t-dac | Digital-to-analog converters (DAC) & specifications | sims: dac?kind=weighted&bits=4&d=1011 ; dac?kind=r2r&bits=4&d=1011
> **Priority:** **Taught in class** well · 19 marks across past papers

A **Digital-to-Analog Converter (DAC)** converts an $n$-bit binary code $D = b_{n-1}\dots b_0$ into a proportional analog voltage or current:
$$V_{out} = V_{FS} \cdot \sum_{i=0}^{n-1} b_i 2^{i-n}$$
where $V_{FS}$ is the reference/full-scale weight.

**1. Binary Weighted Resistor DAC:** Uses an inverting op-amp summing amplifier with input resistors $R, 2R, 4R, \dots, 2^{n-1}R$ connected via switches to $V_{ref}$ (`1`) or GND (`0`):
$$V_{out} = -V_{ref} \frac{R_f}{R} \left(b_{n-1} + \frac{b_{n-2}}{2} + \dots + \frac{b_0}{2^{n-1}}\right)$$
*Drawback:* For large $n$ (e.g., 10-bit), resistor spread ($2^9 = 512\times$) makes precision IC fabrication impractical.

**2. R-2R Ladder DAC:** Uses **only two resistor values** ($R$ and $2R$) regardless of $n$, making it ideal for monolithic ICs (e.g., **DAC0808**, **AD7520**). Each node maintains equal impedance and halves current/voltage at each step.

**DAC Specifications:**
- **Resolution:** $\frac{1}{2^n}$ or step size $\Delta V = \frac{V_{ref}}{2^n}$ (or $\frac{V_{FS}}{2^n - 1}$).
- **Accuracy & Linearity (INL/DNL):** Deviation from the ideal straight line; **Monotonicity** guarantees $V_{out}$ never decreases as digital input increases.
- **Settling Time:** Time for output to settle within $\pm \frac{1}{2}\text{ LSB}$ after an input change.

#### From class
- **Resolution (step size):** $\Delta V = \dfrac{V_R}{2^N}$ for an $N$-bit converter. More bits give a smaller step and a finer output.
- **Op-amp basics used in both converters:** an inverting amplifier gives $V_o = -\dfrac{R_f}{R_{in}}V_{in}$ (the − input is a virtual ground). An inverting **summing** amplifier adds weighted currents, which is exactly what a weighted-resistor or R-2R DAC does.

### Hinglish
Binary Weighted DAC mein har bit ke liye resistor double hota jaata hai ($R, 2R, 4R, 8R\dots$), isliye 8–12 bit mein fabrication mushkil ho jaati hai. R-2R Ladder mein sirf do hi values ($R$ aur $2R$) chahiye — isliye real ICs mein R-2R hi use hota hai!

### Exam answer
**Binary Weighted Resistor DAC (4-bit):**
Each bit $b_3$ (MSB) to $b_0$ (LSB) drives a switch to $-V_{ref}$ (`1`) or GND (`0`) through resistors $R, 2R, 4R, 8R$ into an op-amp summer with feedback resistor $R_f$.

```text fig=de-dacw
b3 ---[ R ]---+
b2 ---[2R ]---+---(-)\
b1 ---[4R ]---+       >---+--- Vout
b0 ---[8R ]---+   (+)/    |
                  |       |
                 GND   [Rf] (feedback from Vout to -)
```
$$V_{out} = V_{ref}\frac{R_f}{R}\left(b_3 + \frac{b_2}{2} + \frac{b_1}{4} + \frac{b_0}{8}\right)$$
**Advantages:** Simple circuit, fast conversion, easy analysis. **Disadvantage:** Wide range of precision resistors required for high bit counts ($2^{n-1}R$), loading issues on switches.

**R-2R Ladder DAC:** Uses only $R$ and $2R$ resistors, gives constant input impedance, and is easily fabricated in ICs like DAC0808.

## t-adc | Sample-and-hold & analog-to-digital converters (ADC) | sims: adc?kind=single&vin=3.2&vref=5&bits=4 ; adc?kind=dual&vin=3.2&vref=5&bits=4 ; adc?kind=sar&vin=5.3&vref=10&bits=4 ; adc?kind=sigma&vin=3.2&vref=5&bits=4 ; adc?kind=counter&vin=5.3&vref=10&bits=4
> **Priority:** **Taught in class** well · 40 marks across past papers · top priority

**ADC Process:** Converting a continuous analog voltage into an $n$-bit digital word takes three steps:
1. **Sampling** (via a **Sample-and-Hold** circuit using an analog switch + holding capacitor $C_H$ + buffer op-amp to keep $V_{in}$ constant during conversion, obeying Nyquist rate $f_s \ge 2f_{\max}$).
2. **Quantization:** Rounding the held voltage into one of $2^n$ discrete levels (step size $Q = \frac{V_{ref}}{2^n}$, quantization error $\le \pm Q/2$).
3. **Encoding:** Mapping the quantized level to an $n$-bit binary number.

**Major ADC Architectures:**
- **Flash (Parallel Comparator) ADC:** Uses $2^n - 1$ comparators and a priority encoder. **Fastest** ($1$ clock cycle), but hardware doubles every bit (e.g., 8-bit needs $255$ comparators).
- **Successive Approximation (SAR) ADC:** Uses a comparator, SAR register, and internal DAC. Performs **binary search** from MSB to LSB in **$n$ clock cycles** (used in **ADC0804**, **ADC0808**).
- **Counter (Ramp) ADC:** Increments a binary counter driving a DAC until $V_{DAC} \ge V_{in}$; takes up to $2^n$ clocks.
- **Dual-Slope ADC:** Integrates $V_{in}$ for fixed time $T_1$, then de-integrates $-V_{ref}$ for measured time $T_2 = T_1 \frac{V_{in}}{V_{ref}}$. Slowest, but cancels $RC$ drift and rejects 50/60 Hz AC noise (used in digital multimeters).
- **V-to-F / V-to-T ADCs:** Convert $V_{in}$ to proportional frequency or pulse width and count pulses over a gate period.

#### From class
- **Block diagram:** analog in → **sample & hold** → **quantization & encoding** → digital out. Resolution $\Delta V = V_R/2^N$.
- **Single-slope ADC:** an integrator makes a ramp, a comparator watches it, and a counter counts clock pulses until the ramp reaches $V_i$. Count $\propto T \propto V_i$. **Drawback:** the ramp slope depends on $RC$, which drifts with temperature and ageing.
- **Dual-slope ADC:** integrate $V_i$ for a fixed time $T_1$, then integrate $-V_R$ back to zero and measure $T_2$: $T_2 = T_1\dfrac{V_i}{V_R}$. $RC$ cancels out, so it is the **most accurate but slow**. Used in measuring instruments (digital multimeters).
- **SAR ADC (binary search):** for 4 bits, try 1000. If $V_{in} \ge V_{DAC}$ keep the 1, otherwise clear it, then try the next bit (0100 or 1100) and so on. After $N$ clocks all bits are decided.

**In the class notes:**

```notes img=de/img/adc-block.webp fig=de-adc-chain
ADC: sampling and holding, then quantization and encoding.
```

```notes img=de/img/single-slope.webp fig=de-single
Single-slope ADC: integrator, comparator, clock and counter.
```

```notes img=de/img/dual-slope.webp fig=de-dualslope
Dual-slope ADC circuit and its integrator output: $T_2 \propto V_i$.
```

```notes img=de/img/sigma-delta.webp fig=de-sigma
Sigma-delta ADC loop and its flowchart.
```

#### Sigma-delta (Σ-Δ) ADC (taught in class; not in the syllabus or past papers)
A loop of four blocks, repeated every clock:
1. **Difference:** $X_2 = X_1 - X_5$ (input minus feedback).
2. **Integrator:** adds $X_2$ to its running total ($X_3$).
3. **Comparator (1-bit quantiser):** $X_4 = 1$ if $X_3 > 0$, else 0.
4. **1-bit DAC:** feeds back $X_5 = +1$ or $-1$.

The output is a fast stream of 1s and 0s whose **density of 1s is proportional to the input**. A digital filter (decimator) averages it into an N-bit result. It gives high resolution from very simple analog parts.

### Hinglish
3 ADCs ka golden comparison yaad rakho: **Flash** = sabse fast ($2^n-1$ comparators, e.g. 8-bit mein $255$), **SAR** = balanced binary search ($n$ clocks), aur **Dual-Slope** = sabse accurate & noise-free (multimeters mein).

### Exam answer
**Successive Approximation Register (SAR) ADC:**
```text fig=de-sar img=de/img/sar.webp
Vin --->(+) Comparator ---> [ SAR Logic ] ---> Digital Out
           ^                      |
        (-)|-----[ n-bit DAC ]<---+
```
**Working:**
1. On Start-of-Conversion (`SOC`), SAR sets MSB $= 1$ and all lower bits $= 0$ (e.g. `1000` for 4-bit).
2. Internal DAC converts this trial code to $V_{DAC} = V_{ref}/2$.
3. Comparator checks $V_{in}$ vs $V_{DAC}$: if $V_{in} \ge V_{DAC}$, MSB is kept `1`; else it is reset to `0`.
4. SAR moves to the next lower bit and repeats until the LSB is tested, then asserts End-of-Conversion (`EOC`).

**Advantages:** Fixed, fast conversion time of only $n$ clock cycles independent of $V_{in}$; high resolution with moderate hardware cost.

**Dual-Slope ADC:** Integrates $V_{in}$ for $2^n$ counts ($T_1$), then integrates $-V_{ref}$ until integrator crosses $0\text{ V}$ ($T_2$). Since $V_{in} = V_{ref}(T_2/T_1)$, accuracy is independent of $R, C$, and clock drift.

# Unit 5 | Semiconductor memories

## t-memory | Memory organization, hierarchy & RAM/ROM/CAM/CCD | sims:
> **Priority:** **Basics only in class** (what RAM, ROM and its types are) · 23 marks across past papers

**Memory Organization:** A memory of size $2^k \times m$ stores $2^k$ words of $m$ bits each using $k$ address lines, $m$ data lines, and `RD`/`WR`/`CS` control signals.
- **Expanding Memory:** To increase **word size** ($m \to 2m$), connect chips in parallel sharing address lines. To increase **capacity** ($2^k \to 2^{k+p}$), connect chips with lower $k$ address lines shared and upper $p$ address lines fed to a $p \times 2^p$ decoder driving Chip Select (`CS`).

**Memory Hierarchy:** As we move up toward the CPU (Registers $\to$ Cache $\to$ Main RAM $\to$ Secondary Disk), **access time decreases**, **cost per bit increases**, and **capacity decreases**.

**Memory Classification:**
- **RAM (Volatile Read/Write):** **SRAM** (6-transistor flip-flop cell; fast, no refresh, used in cache) vs **DRAM** (1 transistor + 1 capacitor; dense, needs periodic refresh, used in main memory).
- **ROM (Non-volatile):** **Masked ROM** (factory programmed), **PROM** (one-time fuse programmable), **EPROM** (UV-light erasable), **EEPROM / Flash** (electrically erasable).
- **Sequential Memories:** Data accessed sequentially rather than randomly, e.g., **CCD (Charge Coupled Device)** shift-register-like storage and magnetic tape.
- **CAM (Content Addressable Memory / Associative):** Searched by **data content** in parallel rather than by address; returns match location in 1 cycle (used in TLBs and cache tags).

#### From class
Only definitions were covered: **ROM** (non-volatile; read only in normal use) and its types **Mask ROM** (programmed at the factory), **PROM** (programmed once by the user), **EPROM** (erased with UV light), **EEPROM** (erased electrically, byte by byte) and **Flash** (erased electrically in blocks), plus **RAM** (read/write, volatile). Learn the definitions well; memory organisation and expansion come from past papers, so practise those answers.

### Hinglish
Memory hierarchy ka simple rule: jitna tez memory (access time kam), utna mehenga (cost zyada)! SRAM flip-flop se banta hai (tez, no refresh), DRAM capacitor se (sasta, refresh zaroori). Aur CAM mein address nahi dete — content daalte hain aur matching address mil jaata hai!

### Exam answer
**Memory Hierarchy & Trade-offs:**
```text fig=de-memory
      /\      CPU Registers   (Fastest, Costliest, Bytes)
     /  \     Cache (SRAM)    (ns, Expensive, KB-MB)
    /----\    Main RAM (DRAM) (10s of ns, Moderate, GB)
   /------\   Secondary Disk  (ms, Cheapest/bit, TB)
```
As access time decreases, cost per bit increases and storage capacity decreases.

**Memory Expansion Example:** To build $4\text{K} \times 8$ memory using $1\text{K} \times 8$ chips:
Use 4 chips. Connect lower 10 address lines ($A_9\text{–}A_0$) to all 4 chips in parallel; feed upper 2 address lines ($A_{11}, A_{10}$) to a 2:4 decoder whose outputs enable the `CS` pin of one chip at a time.

**Key Memory Types:** ROM (non-volatile, stores firmware/BIOS), SRAM/DRAM (volatile main/cache memory), CAM (parallel content-based search), CCD (serial charge-packet memory).

# Extra | Not taught in class

## t-pld | Programmable logic devices (ROM, PLA, PAL, CPLD, FPGA) | sims:
> **Priority:** **Not taught in class** · 32 marks across past papers; learn the past-paper answers only

**Programmable Logic Devices (PLDs)** are ICs containing uncommitted arrays of AND and OR gates (or programmable logic blocks) customized for a user's Boolean functions.

**Three Classic Sum-of-Products PLDs:**
1. **PROM (ROM as a PLD):** **Fixed AND array** (acts as an $n$-to-$2^n$ decoder generating all minterms) + **Programmable OR array**. Best when functions use many minterms (e.g., lookup tables).
2. **PLA (Programmable Logic Array):** **Both AND array and OR array are programmable**. Product terms can be shared across multiple outputs; most flexible but slightly slower due to two programmable planes.
3. **PAL (Programmable Array Logic):** **Programmable AND array** + **Fixed OR array**. Faster and cheaper than PLA, though product terms cannot be shared across different OR gates.

**High-Density PLDs:**
- **CPLD (Complex PLD):** Integrates multiple PAL-like macrocell blocks on one chip connected via a **Programmable Interconnect Array (PIA)**; non-volatile (EEPROM/Flash based), predictable timing.
- **FPGA (Field Programmable Gate Array):** Array of **Configurable Logic Blocks (CLBs)** (using Look-Up Tables + flip-flops), programmable routing channels, and I/O blocks. SRAM-based (volatile, needs boot PROM), supports massive gate counts (millions of gates) and complex sequential designs.

#### Class note
PLDs were not taught. Past papers still give them 32 marks, so learn the definitions and the PLA/PAL comparison from the past-paper answers.

### Hinglish
Teeno simple PLDs ka chart yaad rakhna: **PROM** = Fixed AND + Prog OR, **PAL** = Prog AND + Fixed OR, **PLA** = Dono Programmable! Aur bade bhaiyon mein: **CPLD** = PAL blocks + non-volatile, **FPGA** = CLBs (LUTs) + SRAM-based + huge logic capacity.

### Exam answer
**Comparison of PROM, PLA, and PAL:**
| Feature | PROM | PAL | PLA |
|---|---|---|---|
| AND Array | Fixed (Decoder) | Programmable | Programmable |
| OR Array | Programmable | Fixed | Programmable |
| Term sharing | No | No | Yes |
| Cost & Speed | Low cost, fast | Moderate cost, fast | Higher cost, slower |

**PLA Block Structure:**
```text fig=de-pla
Inputs --> [ Prog AND Array ] --> [ Prog OR Array ] --> Out
```

**CPLD vs FPGA:**
- **CPLD:** Coarse-grained PAL-like macrocells + central interconnect matrix; non-volatile; deterministic pin-to-pin delay; suited for glue logic.
- **FPGA:** Fine-grained LUT-based Configurable Logic Blocks (CLBs) + flip-flops + routing switches; SRAM-based (reprogrammable in-system); suited for DSP, processors, and large-scale digital systems.
