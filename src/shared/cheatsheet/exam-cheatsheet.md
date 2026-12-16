# Exam Cheatsheet

Collapsed FAQ callouts for revision. The sourced wording, including what a mark scheme refuses, is in [[Syllabus]]. When a live paper asks for one advantage, pick any valid bullet.
Organised like the syllabus. Full explanations stay in the topic notes.

## 1 Computing Principles

### 1.1 Processors, I/O and Storage

#### 1.1.1 Structure and Function of the Processor

> [!faq]- What is the role of the ALU?
> The Arithmetic and Logic Unit carries out arithmetic operations (such as addition and subtraction) and logical operations (such as AND, OR and NOT) on data held in registers.

> [!faq]- What is the role of the Control Unit?
> The Control Unit coordinates the activities of the processor by decoding instructions and sending control signals to other components to execute them.

> [!faq]- Describe the purpose of the Program Counter (PC)?
> The Program Counter holds the address of the next instruction to be fetched from memory.

> [!faq]- Describe the purpose of the Accumulator (ACC)?
> The Accumulator holds the result of calculations performed by the ALU, and is often used as a temporary store during processing.

> [!faq]- Describe the purpose of the MAR and MDR?
> The Memory Address Register holds the address of the memory location currently being accessed. The Memory Data Register holds the data (or instruction) that has been fetched from, or is about to be written to, that location.

> [!faq]- Describe the purpose of the CIR?
> The Current Instruction Register holds the instruction that has just been fetched and is about to be decoded and executed.

> [!faq]- Describe the three buses used by the processor?
> The data bus carries data between components; the address bus carries memory addresses from the processor to memory; the control bus carries control signals that coordinate the system.

> [!faq]- Explain how the Fetch-Decode-Execute cycle affects the registers?
> During fetch, the address in the PC is copied to the MAR, the instruction is fetched into the MDR then CIR, and the PC is incremented. During decode, the CU interprets the instruction in the CIR. During execute, registers such as the ACC, MAR and MDR are updated depending on the instruction.

> [!faq]- State three factors that affect CPU performance?
> Clock speed, number of cores, and cache size / type.

> [!faq]- Explain how pipelining improves processor efficiency?
> Pipelining allows overlapping of stages of the FDE cycle so that while one instruction is being executed, another can be decoded and a third can be fetched, increasing the number of instructions completed per unit time.

> [!faq]- Differences between Von Neumann and Harvard architecture?
> **Von Neumann**
> - One shared memory for instructions and data
> - One shared data / address bus path → fetch instruction **or** data, not both at once
>
> **Harvard**
> - Separate memories (and typically separate buses) for instructions and data
> - Can read / write instructions and data simultaneously
>
> **Contemporary**
> - Often Von Neumann main memory with Harvard-style separate instruction / data caches inside the CPU

> [!faq]- Benefits of Harvard architecture compared with Von Neumann?
> **Harvard — benefits**
> - Separate memories / buses for instructions and data → can fetch both at once → faster
> - Instruction memory can be read-only / protected differently from data
>
> **Harvard — drawbacks**
> - Static split of memory → can run out of instruction space while data space is free (and vice versa)
> - More complex / expensive (two buses, more pins / motherboard complexity)
>
> **Von Neumann — benefits**
> - Simpler / cheaper (one shared memory and bus set)
> - Dynamic allocation between code and data (games with big code / small data, or video editing reverse)
>
> **Von Neumann — drawbacks**
> - Von Neumann bottleneck — cannot fetch instruction and data simultaneously on the shared bus

> [!faq]- Benefits of Von Neumann architecture compared with Harvard?
> **Von Neumann — benefits**
> - Less complex and cheaper to develop (shared memory / one data + one address bus)
> - Memory allocated dynamically between instructions and data — suits varied program / data sizes
>
> **Von Neumann — drawbacks**
> - Instructions and data share the bus → cannot read both at once (bottleneck)
>
> **Harvard — benefits (contrast)**
> - Simultaneous instruction and data access → potentially faster
> - Clear separation can aid security / embedded designs

> [!faq]- Drawbacks of Harvard architecture?
> **Harvard drawbacks**
> - Memory split statically between instructions and data → unused space in one cannot help the other
> - More complex and expensive (dual buses / more CPU pins / motherboard complexity)
> - Free data memory cannot hold instructions and vice versa
>
> **Still used because**
> - Simultaneous fetch of instructions and data improves throughput — common inside modern CPUs as separate caches even when main memory is Von Neumann

#### 1.1.2 Types of Processor

> [!faq]- Differences between CISC and RISC processors?
> **CISC**
> - Large instruction set; complex multi-step instructions; variable length common
> - Programs can be shorter; more work in hardware decode
> - Typical use: desktops / laptops (x86)
>
> **RISC**
> - Smaller set of simple instructions, often one cycle / fixed length
> - Easier pipelining; simpler / cooler / lower power hardware
> - Typical use: phones, tablets, embedded (ARM)
> - More instructions / compiler work for complex tasks; longer code in RAM

> [!faq]- Advantages of RISC over CISC?
> **Advantages of RISC (vs CISC)**
> - Simpler hardware → often cheaper, lower power, less heat (suited to phones / embedded / ARM)
> - Instructions typically fixed length / similar duration → easier pipelining
> - Can support higher clock speeds / more efficient execution of compiled code
> - Simpler decode circuitry
>
> **Trade-offs (why not always choose RISC)**
> - More instructions may be needed for a complex task → longer programs, more RAM for code
> - Compiler does more work to generate efficient code

> [!faq]- Advantages of CISC over RISC?
> **Advantages of CISC (vs RISC)**
> - A single instruction can perform a complex multi-step operation
> - Programs may need fewer instructions → less code RAM; compiler’s job can be simpler
> - Common in desktop / laptop (e.g. x86) where compatibility and code density matter
>
> **Trade-offs**
> - More complex circuitry → more expensive, more power / heat
> - Variable / complex instructions make pipelining harder

> [!faq]- What is a GPU and what is it used for?
> A Graphics Processing Unit is a processor with many cores specialised for performing the same operation on large amounts of data in parallel. It is used for graphics rendering and also for non-graphics tasks such as machine learning, scientific simulation and cryptocurrency mining.

> [!faq]- Explain what is meant by a multicore system?
> A multicore system has two or more independent processing cores on a single chip, allowing multiple threads or processes to be executed simultaneously.

> [!faq]- Explain what is meant by parallel processing?
> Parallel processing is the simultaneous execution of parts of a program (or multiple programs) on multiple processors / cores to complete the overall task more quickly.

> [!faq]- Limitations of parallel processing?
> **Limitations of parallel / multicore processing**
> - Not all problems divide into independent parts (Amdahl’s law / serial sections)
> - Overhead coordinating processors / synchronisation / communication
> - Adding cores does not always give proportional speed-up
> - Some algorithms are inherently sequential
> - Shared memory / cache contention can reduce gains

#### 1.1.3 Input, Output and Storage

> [!faq]- Why are different I/O and storage devices chosen for different problems?
> The most suitable device depends on factors such as the type of data, required speed, capacity, portability, durability, cost and whether the data must persist when power is removed.

> [!faq]- Advantages and disadvantages of magnetic storage?
> **Advantages**
> - High capacity at relatively low cost per gigabyte
> - Suitable for bulk / long-term storage (HDD) and large sequential backups (tape)
> - Non-volatile — data kept without power
>
> **Disadvantages**
> - Slower access / seek times than solid-state storage
> - Moving parts → less robust, sensitive to knocks / vibration
> - Higher power use and noise than SSD (HDD)
> - Tape: slow random access (must wind to the right place)

> [!faq]- Advantages and disadvantages of flash / solid-state storage?
> **Advantages**
> - Fast random access (no mechanical seek)
> - No moving parts → more robust / portable / quieter
> - Lower power use than magnetic HDD (good for laptops / mobile)
> - Silent operation
>
> **Disadvantages**
> - Higher cost per gigabyte than magnetic HDD
> - Limited write / erase cycles (wear); defragmentation is harmful on SSD
> - Capacity still often lower / more expensive for the same bulk store as HDD

> [!faq]- Advantages and disadvantages of optical storage?
> **Advantages**
> - Cheap, portable media for distribution and offline archiving
> - Easy to mail / store shelves of discs
> - Read-only media can protect against accidental overwrite (depending on type)
>
> **Disadvantages**
> - Lower capacity than modern magnetic / flash drives
> - Slower access than HDD / SSD
> - Discs scratch easily; need a compatible drive
> - Less used for day-to-day storage now

> [!faq]- Describe the difference between RAM and ROM?
> RAM is volatile read/write memory used to store data and programs currently in use, whereas ROM is non-volatile memory whose contents are typically fixed and used to store bootstrap / firmware instructions.

> [!faq]- What is virtual storage?
> Virtual storage is storage that appears as one logical area but may be remote / networked / cloud-based (or several devices combined), rather than a single drive attached only to one machine.

> [!faq]- Advantages of virtual / remote storage for backups?
> **Advantages**
> - Data stored away from the local machine → local fire / theft / disk failure does not destroy the only copy
> - Capacity can be expanded as needed (often pay for what you use)
> - Accessible from other machines / sites
> - Several machines can back up centrally without on-site backup hardware
> - Can support versioning and off-site disaster recovery
>
> **Disadvantages / risks**
> - Needs reliable network / internet; restore can be slow for large volumes
> - Ongoing subscription / bandwidth cost
> - Security / privacy depends on the provider (encryption, jurisdiction)
> - Organisation may lose direct physical control of the media

> [!faq]- Advantages and disadvantages of using thin clients with virtual machines (e.g. in a school)?
> **Advantages**
> - More efficient use of computing resources (workstations less likely idle; resources allocated dynamically to power users)
> - Thin clients cheaper and physically smaller than full desktops → more desk space, lower hardware cost
> - Central management of software, updates, security and backups
> - Easier to replace / reset a failed thin client
>
> **Disadvantages**
> - Can overload the network if bandwidth is poor
> - Process lag if many large processes run at once on the server
> - If a VM hangs / crashes the user often cannot reboot it locally
> - Some peripherals may be incompatible with thin clients / VMs
> - Depends on server and network availability (single point of failure risk)

### 1.2 Software and Software Development

#### 1.2.1 Systems Software

> [!faq]- What is the purpose of an operating system?
> An operating system manages the hardware and software resources of a computer and provides an interface between the user / applications and the hardware. It handles tasks such as memory management, process scheduling, interrupts, and input/output.

> [!faq]- Explain the difference between paging and segmentation?
> Paging divides memory into equal-sized blocks called pages (and frames in physical memory). Segmentation divides memory into logical, variable-sized segments such as code, data or stack. Pages are fixed size; segments are sized by logical need.

> [!faq]- What is virtual memory?
> Virtual memory allows a process to use more memory than is physically available by storing inactive pages or segments on secondary storage (for example a hard disk or SSD) and swapping them into RAM when needed.

> [!faq]- What happens when an interrupt occurs during the FDE cycle?
> At a safe point (typically at the end of an instruction), the processor finishes the current instruction, saves the current state (for example registers / PC), then jumps to the Interrupt Service Routine (ISR) for that interrupt. After the ISR completes, the saved state is restored and the original process continues.

> [!faq]- Compare Round Robin and Shortest Job First scheduling?
> Round Robin gives each ready process a fixed time slice (quantum) in turn, which is fair and responsive for interactive systems. Shortest Job First selects the process with the shortest estimated total run time first, which can minimise average waiting time but may starve longer jobs and needs accurate estimates.

> [!faq]- Give one difference between a multi-user OS and a real-time OS?
> **Multi-user OS**
> - Allows several users to share the same computer at the same time (not merely multiple accounts)
> - Example: university / terminal server
>
> **Real-time OS**
> - Optimised to handle and respond to inputs with no wait / within a guaranteed response time
> - Example: aircraft control, airbags, industrial control (mission-critical)
>
> Also know: multi-tasking (home PC), distributed (clusters / cloud rendering), embedded (washing machine — restricted ops, often ROM).

> [!faq]- Describe four types of operating system, with an example of each?
> Multi-tasking: optimised to run multiple processes / programs concurrently (e.g. a home / personal computer). Distributed: designed so the same task runs over multiple machines (e.g. SETI / cloud rendering clusters). Embedded: restricted set of operations to conserve resources, often read-only (e.g. washing machine). Real-time: responds to inputs within a guaranteed time (e.g. aircraft / mission-critical control).

> [!faq]- What is the role of the BIOS?
> The BIOS (Basic Input/Output System) is firmware that runs at start-up. It initialises and tests hardware (POST), locates a bootable device, and loads the bootloader / operating system into memory.

> [!faq]- What is a device driver?
> A device driver is software that acts as a translator between the operating system and a specific hardware device, allowing the OS to communicate with that device without knowing its low-level details.

> [!faq]- Give two uses of a virtual machine?
> (1) Running one operating system inside another (for example testing Linux on a Windows host). (2) Executing intermediate code such as bytecode on a software-defined machine (for example the Java Virtual Machine).

> [!faq]- Advantages and disadvantages of using a (system) virtual machine?
> **Advantages**
> - Run another OS / isolate software for testing without a second physical machine
> - Better utilisation of host hardware; multiple VMs on one server
> - Snapshots / easy reset for labs and malware analysis
> - Can execute intermediate code on a software machine (e.g. JVM) — portability
>
> **Disadvantages**
> - Performance overhead versus running natively
> - If the VM hangs / crashes, user may be unable to reset it like a local PC
> - Needs enough host CPU / RAM / storage
> - Licensing and security of the host still matter; misconfiguration can expose guests

#### 1.2.2 Applications, Utilities and Licensing

> [!faq]- What is the difference between application software and utility software?
> Application software allows the user to solve a problem / complete a task (e.g. word processor, spreadsheet). Utility software is designed to monitor, manage or maintain a computer system (e.g. antivirus, backup, defragmentation).

> [!faq]- Give three examples of utility software?
> Any three from: disk defragmentation; file management; device driver; system cleanup; anti-virus / anti-malware; firewall; backup; compression.

> [!faq]- What is the difference between open-source and closed-source software?
> Open-source software allows access to / modification of the source code (usually under a licence). Closed-source (proprietary) software keeps the source code private; users normally receive only a compiled executable and often pay for licences.

> [!faq]- Advantages of open-source software that examiners credit?
> **Advantages of open source**
> - Access to / modification of source code → tailor to needs, fix bugs, audit security
> - Often no licence purchase cost (saves money) — though support may still be paid
> - Large community may find and fix bugs quickly; wide pool of support / documentation for popular projects
> - Can redistribute under the licence terms
> - Avoid vendor lock-in for some organisations
>
> **Disadvantages of open source**
> - Support may be community-based rather than a guaranteed vendor SLA
> - Quality varies; smaller projects may be abandoned
> - Public source can help attackers study code (for high-security niches some prefer proprietary)
> - Licence obligations (e.g. GPL copyleft) may not suit all commercial products

> [!faq]- Disadvantages of closed-source / proprietary software?
> **Disadvantages of closed source**
> - No access to source → cannot modify / improve / fix bugs yourself
> - Usually cost to purchase licences / ongoing fees
> - Vendor lock-in; updates and features depend on the vendor
> - Harder for the organisation to audit the code for security
>
> **Advantages of closed source (also learn these)**
> - Official vendor support, documentation and SLAs
> - Source not exposed to competitors (protects IP)
> - Often polished, extensively tested products
> - Easier to keep trading / proprietary algorithms secret

> [!faq]- Justify a suitable application for producing a school magazine with text and images?
> Desktop publishing / word-processing / DTP software is suitable because it supports layout of text and images, fonts, columns and export to print-ready formats. A spreadsheet would be unsuitable as its primary purpose is numerical calculation, not page layout.

#### 1.2.2 Translators

> [!faq]- What is the purpose of an assembler?
> An assembler translates assembly language into machine code that can be executed by the processor. It typically creates one line of object / machine code for each line of assembly source, and can produce an executable file.

> [!faq]- Compare a compiler, an interpreter and an assembler?
> A **compiler** translates all the high-level source at once and creates an executable file. An **interpreter** does not produce a standalone executable in the same way — the program needs to be translated each time it is run. An **assembler** creates one line of object code for each line of assembly source (and may create an executable).

> [!faq]- Reasons a company might choose a compiler for distributing a game?
> **Why choose a compiler (e.g. for a shipped game)**
> - Protects source code / IP — competitors cannot easily steal ideas from distributed binaries
> - Compiled program usually runs faster (no line-by-line translation at run time)
> - End users do not need the compiler or source; distribute an executable
> - Many errors caught before release during compilation
>
> **Compiler disadvantages (contrast)**
> - Whole program must usually be recompiled after changes → slower edit–test cycle in early development
> - Compiled code is platform / architecture specific unless rebuilt
> - Debugging during development can be slower than with an interpreter

> [!faq]- How would intermediate language like bytecode be used in subsequent steps?
> - Can be directly executed by Virtual Machines
> - (Frequently used code blocks) Can be compiled further with Just In Time compilation

> [!faq]- Advantages of using an interpreter rather than a compiler during development?
> **Advantages of an interpreter (especially in development)**
> - Errors identified quickly — stop at / near the faulty statement; no wait for full compile
> - Immediate testing after small changes
> - Same source can run on any machine with a compatible interpreter (portability of source)
> - Good for scripting and learning
>
> **Disadvantages of an interpreter**
> - Slower execution (translate each time; loops re-translated)
> - Source + interpreter needed every run — harder to protect IP
> - No single standalone executable in the classic sense

> [!faq]- Explain why an assembler is needed?
> Assembly language uses mnemonics that are easier for programmers to understand than binary machine code, but the processor can only execute machine code. An assembler converts the assembly instructions into the corresponding machine-code instructions.

#### 1.2.2 Stages of Compilation and Linking

> [!faq]- What is the purpose of lexical analysis?
> Lexical analysis breaks the source code into tokens and identifies elements such as keywords, identifiers, operators and literals.

> [!faq]- What is the purpose of syntax analysis?
> Syntax analysis checks that the sequence of tokens follows the grammatical rules of the programming language.

> [!faq]- What is code optimisation?
> Code optimisation modifies the generated code to improve efficiency, such as reducing execution time, memory use or the number of instructions, without changing the program's behaviour.

> [!faq]- Why is a linker required?
> A linker combines separately compiled object-code files and library code and resolves references between them to produce an executable program.

> [!faq]- What is the purpose of a loader?
> A loader places an executable program into main memory, prepares the required memory and libraries, and allows execution to begin.

> [!faq]- Advantages of using a library?
> **Advantages of libraries**
> - Reuse pre-written, tested code → less development time and duplication
> - Fewer bugs than writing everything from scratch
> - Standardised routines (e.g. maths, GUI, networking)
> - Easier maintenance when the library is updated centrally
>
> **Disadvantages / risks**
> - Dependency on external code / version compatibility
> - May include unused code increasing size
> - Licence obligations; security of third-party code

#### 1.2.3 Software Development Methodologies

> [!faq]- Advantages and disadvantages of the Waterfall lifecycle?
> **Advantages:** easy to understand / manage; clear stages; progress measurable against a plan; lots of documentation; requirements agreed before coding; suits stable requirements and regulated environments (e.g. aviation).
> **Disadvantages:** changes are hard / expensive; users see working software late; requirement mistakes found late; large rework if an early stage was wrong; less flexible than iterative approaches.
> **Use when:** requirements clear and unlikely to change; technology well understood; formal documentation required.

> [!faq]- Advantages and disadvantages of Agile?
> **Advantages:** responds to changing requirements; frequent working releases; strong customer involvement; problems found earlier; prioritise valuable features first.
> **Disadvantages:** less predictable final scope / cost / time; needs committed customer; documentation can be lighter; hard to fix price / contract sometimes; scope creep if poorly managed.
> **Use when:** requirements unclear or will evolve; customer can collaborate; early delivery of partial value matters.

> [!faq]- Extreme Programming, Spiral and RAD — key points?
> **XP:** pair programming, frequent releases, test-driven focus, customer on-site; high quality / feedback but intense and needs skilled, co-located teams.
> **Spiral:** iterative cycles with explicit **risk analysis** each loop; good for large / high-risk projects; can be complex and costly to run.
> **RAD:** prototypes / reusable components for fast delivery with user involvement; needs modular problems and strong user availability; may sacrifice structure / scalability if rushed.

#### 1.2.4 Programming Paradigms, Assembly and Addressing

> [!faq]- What is a programming paradigm?
> A programming paradigm is a fundamental style or approach to writing programs — for example procedural, object-oriented or functional. Different paradigms organise code and data in different ways and suit different kinds of problem.

> [!faq]- Describe procedural programming?
> Procedural programming structures a program as a sequence of instructions grouped into procedures / functions. Data is typically stored in variables and passed into procedures. Control flow uses sequence, selection and iteration.

> [!faq]- Why is assembly language needed?
> Assembly language uses mnemonics that are easier for humans to read than binary machine code, while still mapping closely to individual processor instructions. An assembler translates assembly into machine code that the CPU can execute.

> [!faq]- What does the LMC instruction `LDA 12` do?
> It loads the contents of memory address 12 into the accumulator.

> [!faq]- Explain immediate addressing?
> In immediate addressing, the operand is the actual value to use, not a memory address. For example, loading the number 5 directly into the accumulator.

> [!faq]- Explain the difference between direct and indirect addressing?
> Direct addressing uses the operand as the memory address of the data. Indirect addressing uses the operand as the address of a location that itself holds the address of the data (a pointer to the data).

> [!faq]- What is indexed addressing?
> Indexed addressing forms the effective address by adding an index register value to a base address. It is useful for accessing elements of an array by changing the index.

#### 1.2.4 Object-Oriented Programming

> [!faq]- Define a class and an object?
> A class is the definition of a type of thing: the attributes it stores and the methods that operate on those attributes. An object is one instance created from that class, with its own values for the attributes.

> [!faq]- Explain encapsulation?
> Encapsulation keeps an object's attributes inside the object and provides public methods to read or change them. Other code uses those methods, so the attribute can be checked before it changes and the rest of the program depends on the methods rather than on how the data is stored.

> [!faq]- A class `Student` inherits from a class `Member`. The constructor of `Student` receives a name, an id and a tutor group. State the role of `super.new(name, id)`?
> `super.new(name, id)` runs the constructor of `Member`, so the inherited attributes `name` and `id` are set up. `Student` then stores `tutorGroup` itself.

> [!faq]- `Member` and `Student` both have a method `describe()`. A list holds a mixture of `Member` and `Student` objects, and the program calls `describe()` on each one. Explain what polymorphism means here?
> The call uses one method name. The object decides which version runs: a `Member` runs `Member`'s `describe()`, and a `Student` runs `Student`'s `describe()`.

### 1.3 Exchanging Data

#### 1.3.1 Compression, Encryption and Hashing

> [!faq]- What is the difference between lossy and lossless compression?
> **Lossless** — reduces size without permanently discarding information; original can be reconstructed exactly (e.g. ZIP, PNG, FLAC). Used when accuracy matters (text, executables, some images).
> **Lossy** — permanently removes less-important information; smaller files but original cannot be fully restored (e.g. JPEG, MP3, MP4). Used when slight quality loss is acceptable.
>
> **Lossless — advantages:** exact recovery; safe for critical data. **Disadvantages:** usually less compression than lossy on photos/audio/video.
> **Lossy — advantages:** much smaller files; faster transmission / streaming. **Disadvantages:** irreversible quality loss; artefacts if over-compressed; unsuitable when every bit must be preserved.

> [!faq]- Explain how run-length encoding compresses data?
> RLE replaces consecutive repeated values with a value + count (e.g. `AAAAAABB` → `6A2B`).
>
> **Advantages:** simple; fast; lossless; great on long runs (simple graphics, some sensor data).
> **Disadvantages:** poor without long runs; can increase size in the worst case; not enough alone for complex photos/music.

> [!faq]- Explain dictionary coding?
> Replaces repeated patterns / phrases with short dictionary codes. Both ends use the same dictionary (or build it adaptively). Principle behind many ZIP-style methods.
>
> **Advantages:** lossless; excellent for text / recurring phrases even if not consecutive single-symbol runs.
> **Disadvantages:** dictionary overhead; more complex than RLE; random data compresses poorly.

> [!faq]- What is the difference between symmetric and asymmetric encryption?
> **Symmetric** — same key encrypts and decrypts.
> **Asymmetric** — public key + private key pair (encrypt with one, decrypt with the other).
>
> **Symmetric — advantages:** fast; good for large volumes; simple shared secret.
> **Symmetric — disadvantages:** key distribution problem; if key leaks all traffic with it is readable; many users → many shared keys to manage.
>
> **Asymmetric — advantages:** no need to share one secret first; public keys can be published; supports secure key exchange / authentication patterns.
> **Asymmetric — disadvantages:** slower; key-pair / certificate complexity; private key must stay absolutely secret.
>
> Practice often uses **hybrid**: asymmetric to share a session key, then symmetric for the bulk data.

> [!faq]- When is asymmetric encryption useful compared with symmetric?
> **Prefer asymmetric** for open communication channels (only public key shared; private stays secret) and when verifying sender / origin matters.
> **Prefer symmetric** for local storage / bulk data when parties already share a secret (or after a session key was exchanged).

> [!faq]- What is hashing, and give two uses?
> Hashing is a **one-way** (non-reversible) mathematical process that produces a fixed value from an input. Uses: (1) storing password hashes — on login, hash the entered password and compare with the stored hash; (2) integrity / checksums — detect if data has changed. Hashing is not useful when the original data must later be returned to the user.

> [!faq]- Why should passwords be stored as hashes rather than encrypted values that can be decrypted?
> Once hashed, it is impossible to return to the original password; even the system operator should not recover it. Encryption is reversible with a key, which is a greater risk if that key were stolen.

#### 1.3.2 Relational Databases, Keys, ER and Normalisation

> [!faq]- What is the difference between a flat-file database and a relational database?
> A flat-file database stores data in a single table. A relational database stores data in multiple linked tables, usually connected using primary and foreign keys.

> [!faq]- What is a primary key?
> A primary key uniquely identifies each record in a table. No two records may share the same primary key value, and it should not be null.

> [!faq]- What is a foreign key?
> A foreign key is an attribute in one table that references the primary key of another table, creating a relationship between the tables.

> [!faq]- What is a secondary key?
> A secondary key is an attribute (or set of attributes) that is indexed to allow records to be found efficiently, but is not necessarily unique. It is used for searching rather than uniquely identifying a record.

> [!faq]- What does it mean for a relation to be in first normal form (1NF)?
> Every attribute contains atomic values only, there are no repeating groups of attributes, and each record is uniquely identified by a primary key.

> [!faq]- What is the difference between 2NF and 3NF?
> 2NF removes partial dependencies on part of a composite primary key. 3NF also removes transitive dependencies, so non-key attributes depend only on the primary key and not on other non-key attributes.

> [!faq]- Why are databases indexed?
> An index allows the DBMS to locate records matching a search value more quickly, without scanning every row. The trade-off is extra storage and slower inserts/updates because the index must be maintained.

#### 1.3.2 Data Capture, Management and Exchange

> [!faq]- Give three methods of capturing data for a database?
> Examples include paper or on-screen forms, optical character recognition (OCR), optical mark recognition (OMR), barcodes / QR codes, sensors, and magnetic stripe or chip readers.

> [!faq]- What is the difference between capturing data and selecting data?
> Capturing data means collecting data and entering it into a system. Selecting data means retrieving a required subset of stored data, for example using SQL or Query by Example (QBE).

> [!faq]- What is Query by Example (QBE)?
> QBE is a visual way of building a database query. The user enters example criteria in a grid or form, and the DBMS converts that into a query (often SQL) without the user writing the SQL themselves.

> [!faq]- Give two common formats used when exchanging data between systems?
> Common transferable formats include CSV and JSON. XML is also widely used for structured data exchange.

> [!faq]- Why might an organisation exchange data automatically rather than manually?
> Automatic exchange is faster, reduces typing errors and can keep systems updated regularly without relying on people to copy data by hand.

#### 1.3.2 SQL

> [!faq]- What does the SQL SELECT statement do?
> SELECT retrieves data from one or more tables. You specify the fields to return, the table(s) to use, and optional conditions that filter which rows are included.

> [!faq]- Write an SQL statement to list the names of all students in Year 12?
> `SELECT StudentName FROM Student WHERE YearGroup = 12;`

> [!faq]- What is the purpose of a JOIN in SQL?
> A JOIN combines rows from two tables based on a related column, typically matching a foreign key to a primary key. In OCR, JOIN means an inner join.

> [!faq]- What is the difference between the wildcards `*` and `%` in OCR SQL?
> In `SELECT`, `*` means all fields. In a `LIKE` pattern, `%` matches any sequence of characters. OCR also allows `*` as a wildcard in pattern matching where appropriate.

> [!faq]- What does `DROP` do, and why is it dangerous?
> `DROP` deletes a whole table (or other database object) and its structure. Unlike deleting selected rows, the table itself is removed, so it must be used with extreme care.

#### 1.3.2 Referential Integrity and Transactions

> [!faq]- What is referential integrity?
> Referential integrity means that every foreign key value must match an existing primary key in the related table, or be null if nulls are allowed. It prevents “orphaned” references to records that do not exist.

> [!faq]- What is a transaction in a database?
> A transaction is a sequence of database operations treated as a single logical unit of work. It should complete fully or not at all, leaving the database in a valid state.

> [!faq]- What do the letters in ACID stand for?
> Atomicity, Consistency, Isolation and Durability.

> [!faq]- Why is record locking used?
> Record locking prevents two transactions from changing the same record at the same time, which could cause lost updates or inconsistent data. One transaction holds a lock until it finishes with that record.

> [!faq]- What is the difference between accidental redundancy and deliberate redundancy?
> Accidental redundancy is unwanted duplication caused by poor design and can lead to inconsistency. Deliberate redundancy is intentional duplication, for example backups or archived copies kept for recovery or performance.

#### 1.3.3 Networks

> [!faq]- What is a protocol?
> A protocol is a set of rules that devices follow so that data can be transferred successfully between them. It may specify format, timing, addressing and error checking.

> [!faq]- Why are standards important on a network?
> Standards let hardware and software from different manufacturers interoperate. Without agreed standards, devices may not communicate reliably.

> [!faq]- Why is protocol layering used?
> Layering splits networking into self-contained layers so each layer has a clear job, hides detail from adjacent layers (abstraction), allows one layer to be changed without rewriting the others, groups related protocols, and makes troubleshooting easier.

> [!faq]- Describe the purpose of the transport layer in the TCP/IP stack?
> The transport layer provides end-to-end communication between applications. It can split data into segments, add port numbers so the correct process receives the data, and (with TCP) provide reliable delivery through acknowledgements and retransmission.

> [!faq]- What is the role of DNS?
> The Domain Name System translates human-readable domain names (such as `ocr.org.uk`) into IP addresses that routers use to deliver packets.

> [!faq]- Compare packet switching and circuit switching?
> Packet switching splits a message into packets that may take different routes and are reassembled at the destination. Circuit switching sets up a dedicated path for the whole communication. Packet switching uses the network more efficiently for bursty data; circuit switching can give a more predictable connection once established.

> [!faq]- Advantages and disadvantages of a client-server network compared with peer-to-peer?
> **Client–server — advantages**
> - Centralised security, user accounts, access control
> - Central backup and software management / updates
> - Files and services in one managed place; scales for large organisations
> - Easier to enforce policy and audit
>
> **Client–server — disadvantages**
> - Server is a single point of failure — if it fails, many clients lose the service
> - Server can become a bottleneck under heavy load
> - Servers are expensive and may need specialist staff
> - Higher setup / maintenance cost than a simple P2P home network
>
> **Peer-to-peer — advantages**
> - Cheap and easy to set up; no dedicated server
> - No single server failure taking everyone down
> - Popular files can be fetched from many peers (load spread)
>
> **Peer-to-peer — disadvantages**
> - Harder to secure and back up consistently
> - Files duplicated / hard to find; performance depends on peers staying online
> - Less suitable for large organisations needing strict control
> - Often associated with unmanaged / illegal sharing contexts in exam scenarios

> [!faq]- Describe the purpose of a firewall?
> A firewall monitors and filters traffic entering or leaving a network according to rules, helping to block unauthorised access and some malware traffic.

> [!faq]- Describe the purpose of a proxy server?
> A proxy acts as an intermediary between clients and the wider internet. It can cache pages, filter requests, and hide internal IP addresses from external servers.

#### 1.3.4 Web Technologies

> [!faq]- What are the roles of HTML, CSS and JavaScript in a web page?
> HTML defines the structure and content of the page (headings, paragraphs, links, images). CSS controls presentation (layout, colours, fonts). JavaScript adds interactivity and client-side behaviour (responding to clicks, validating forms, updating the page without a full reload).
>
> You must be able to read, write, amend and interpret the appendix 5d set below, not only name the three languages. A tag, property or JavaScript feature from outside that set is explained in the question.

> [!faq]- Which HTML must you be able to write, and how is it marked?
> Tags a paper may use without explaining them:
> - `html`, `head`, `title`, `link`, `body`
> - `h1`, `h2`, `h3`, `p`, `div`
> - `a` with `href`; `img` with `src`, `alt`, `height`, `width`
> - `form`; `input` with `type` and `name` (`type="text"`, `type="password"`, `type="submit"`)
> - `ul`, `ol`, `li`; `script`
> - `class` and `id` on an element
>
> Mark-scheme rules, from H446/01 June 2023:
> - Tags are not case sensitive
> - A list needs the opening tag and the closing `ul` or `ol`
> - A link needs `href`
> - A form needs the visible text the question asks for, `type="password"` when a password is asked for, and `type="submit"`
>
> ```html
> <ul>
>   <li>Bring a laptop</li>
>   <li>Sign in at the desk</li>
> </ul>
> <a href="rules.html">Club rules</a>
> ```

> [!faq]- How do you attach CSS and JavaScript, externally and internally?
> External means a separate file. Internal means the rules or the program sit in this page. `link` and `script` go in the `head`. A `script` needs its closing tag. `link` does not.
>
> CSS, external. One file can style every page that links to it.
>
> ```html
> <link rel="stylesheet" href="style.css">
> ```
>
> CSS, internal. The rules apply only to this page.
>
> ```html
> <style>
>   h1 { color: blue; }
> </style>
> ```
>
> A `style` attribute on one element is a third place for a rule. It does not answer a question about every `h1`, or every element of a class.
>
> JavaScript, external.
>
> ```html
> <script src="script.js"></script>
> ```
>
> JavaScript, internal.
>
> ```html
> <script>
>   alert("Hello World");
> </script>
> ```

> [!faq]- Which CSS must you be able to write, and how is it marked?
> Three selectors. An element rule matches every element of that kind. A class rule (`.infoBox`) matches every element carrying that class. An id rule (`#menu`) matches the one element with that id.
>
> ```css
> h1 { color: blue; }
> .infoBox { background-color: green; }
> #menu { background-color: #A2441B; }
> ```
>
> Properties: `background-color`, `border-color`, `border-style`, `border-width`, `color`, `font-family`, `font-size`, `height`, `width`.
>
> - Spell `color` the CSS way. `colour` is penalised once
> - A colour may be a name (`navy`, `blue`) or hex (`#FFFFFF` white, `#FF0000` red)
> - A missing semicolon is ignored
> - A rule may sit in a linked stylesheet, a `style` block, or one element's `style` attribute
> - `style` on a single element does not answer a question about every `h1`, or every element of a class

> [!faq]- Which JavaScript must you be able to write, and how is it marked?
> Three outputs. `getElementById` finds the one element with that id. Assigning to `innerHTML` replaces what is inside it. `document.write` writes into the document. `alert` opens a message box.
>
> ```javascript
> chosenElement = document.getElementById("example");
> chosenElement.innerHTML = "Hello World";
> document.write("Hello World");
> alert("Hello World");
> ```
>
> - Input is a value read from a form. The marks are for what the program does with that value. The exact line that reads it need not be memorised
> - A small slip in JavaScript syntax is not penalised
> - Selection, iteration and functions follow the pseudocode. The paper does not ask for objects, files, or how arguments are passed

> [!faq]- How does a search engine index web pages?
> Crawlers (spiders) follow links to collect pages. Tags are stripped, words are lowercased, and stop words such as `the`, `and`, `of` and `to` are dropped. The inverted index then maps each remaining term to the pages that contain it, so a query is a lookup rather than a scan of the whole web.
>
> A query keeps a page only when that page contains every remaining query word. `cpu` on P1 and `cache` on P1 and P2 returns P1 only for the query `cpu cache`.

> [!faq]- Explain the basic idea of PageRank?
> PageRank estimates a page's importance using the link structure of the web. A page ranks more highly if many other pages link to it, especially if those linking pages are themselves highly ranked.
>
> A link from page Q to page P is a vote worth that page's rank shared across its outbound links. Use the formula the question prints. The damping factor is the probability of following a link; the rest is the chance of jumping to a page at random, which stops a page with no inbound link from staying at zero.

> [!faq]- Advantages of server-side processing and one advantage of client-side processing?
> **Server-side — advantages**
> - Business logic, database access and secrets stay on the server (security / control)
> - Powerful server hardware; central updates of logic
> - Works with thin clients; consistent rules for all users
> - Cannot be trivially bypassed by editing browser code
>
> **Server-side — disadvantages**
> - Network round-trip latency for each request
> - Server can become a bottleneck; needs reliable connectivity
> - Hosting / scaling cost
>
> **Client-side — advantages**
> - Immediate UI response; less waiting for the server
> - Reduces server load for simple tasks (validation hints, animations)
> - Can use local device capabilities
>
> **Client-side — disadvantages**
> - Code is visible / alterable by the user — not trusted for security-critical checks alone
> - Depends on client CPU, browser and settings; cross-browser differences
> - Secrets must never live only in client code

> [!faq]- Why might form validation be done on both the client and the server?
> Client-side validation gives fast feedback and catches simple mistakes before submission. Server-side validation is still required because client-side checks can be bypassed; the server must not trust data from the browser.

### 1.4 Data Types, Data Structures and Algorithms

#### 1.4.1 Data Types and Number Representation

> [!faq]- Why do computers store data in binary?
> Computers are made of switches / logic gates with two states (on/off), which map naturally to binary values $0$ and $1$.

> [!faq]- Convert the denary number 45 into 8-bit binary?
> $45 = 32 + 8 + 4 + 1$, so the binary is `00101101`.

> [!faq]- Represent $-13$ in 8-bit two's complement?
> $+13$ is `00001101`. Invert to get `11110010`, then add 1 to get `11110011`.

> [!faq]- Advantages of two's complement over sign and magnitude?
> **Advantages of two’s complement**
> - Addition / subtraction with the same adder circuitry (no separate subtract hardware)
> - Only one representation of zero
> - Slightly larger range for the same bit length than sign-and-magnitude
> - Natural wrap-around arithmetic used by CPUs
>
> **Disadvantages / notes**
> - Harder for humans to read negative values at a glance than sign-and-magnitude
> - Asymmetric range (e.g. −128…+127 in 8-bit)

> [!faq]- How do ASCII and UNICODE represent text?
> Each character is given a separate binary code. ASCII / Extended ASCII use a fixed number of bits per character; UNICODE uses more bits so many more characters / scripts can be represented.

> [!faq]- Why are floating-point numbers often normalised?
> Normalisation maximises the number of significant bits stored in the mantissa, which improves precision / accuracy for a given number of bits, and gives each value a unique representation (apart from zero). Changing mantissa/exponent bit lengths trades precision against range.

> [!faq]- Convert `AF` from hexadecimal to denary?
> $A = 10$, $F = 15$, so $10 \times 16 + 15 = 175$.

> [!faq]- Explain how an AND mask can clear selected bits?
> AND with 0 forces a bit to 0; AND with 1 leaves a bit unchanged. A mask of `0`s in the positions to clear and `1`s elsewhere therefore clears those bits.

#### 1.4.2 Arrays, Lists, Tuples and Records

> [!faq]- A program stores the 30 fixed desk numbers in a classroom. Explain why an array is suitable?
> The number of desks is known in advance and does not change, and every value is the same kind of data. An array stores a fixed number of elements of one type and each desk can be reached directly by its index.

> [!faq]- A program stores a player's `(x, y)` position, and the position must not be altered by a function that only reads it. Explain why a tuple is suitable?
> A tuple stores an ordered group of values, and those values stay as they were when the tuple was created. A function can read `x` and `y` by position, and it cannot replace either value inside the existing tuple.

> [!faq]- A student is stored as a name, a year group and an average mark. Explain why a record is more suitable than three separate arrays?
> A record keeps the three fields of one student together, and the fields may have different types. With three parallel arrays, the name at index `i` must be kept aligned with the year and the mark at the same index. One record removes that bookkeeping.

> [!faq]- `marks[2][0][8]` is a reading in a 3D array organised as week, day, hour. Which reading is it?
> It is the reading for week index 2, day index 0, hour index 8.

#### 1.4.2 Linked Lists, Stacks and Queues

> [!faq]- Explain how a stack differs from a queue in where data is added and removed?
> A stack adds and removes data at the same end, called the top, so the last item added is the first item removed. A queue adds data at the rear and removes data at the front, so the first item added is the first item removed.

> [!faq]- A linked list stores the values `4 → 7 → 1`, and `head` points at `4`. Describe the steps to insert `9` at the front?
> Create a node holding `9`. Set that node's next pointer to the node that `head` currently points at, which is `4`. Then set `head` to the new node. The list is `9 → 4 → 7 → 1`.

> [!faq]- A linear queue of capacity 4 holds two items, but `rear` is already at the last index. Explain why a further enqueue can fail, and how a circular queue avoids that failure?
> Dequeues have moved `front` forward, so empty slots exist at the start of the array while `rear` has reached the end. A linear queue treats `rear` at the last index as full. A circular queue moves `rear` back to index 0 with modulo arithmetic, so those empty slots can be used.

> [!faq]- State one use of a stack and one use of a queue?
> A stack stores return addresses when procedures call each other, because the most recent call must return first. A queue stores print jobs, because the job that arrived first should be printed first.

#### 1.4.2 Trees and Binary Search Trees

> [!faq]- State the result of a post-order traversal and a breadth-first traversal of the tree with root `A`, left subtree rooted at `B` (children `D` and `E`), and right child `C`?
> Post-order visits the left subtree, then the right subtree, then the node, so the order is `D, E, B, C, A`. Breadth-first visits level by level, so the order is `A, B, C, D, E`.

> [!faq]- The values `8, 3, 10, 1, 6` are inserted, in that order, into an empty binary search tree. Draw the resulting tree?
> `8` is the root. `3` is the left child of `8`. `10` is the right child of `8`. `1` is the left child of `3`. `6` is the right child of `3`.

> [!faq]- Explain how a binary search tree is searched for a key?
> Start at the root. If the key equals the current node, the search stops. If the key is smaller, the search continues in the left subtree. If the key is larger, the search continues in the right subtree. An empty subtree means the key is absent.

> [!faq]- A node in a binary search tree has two children and must be deleted. Describe how?
> Find the in-order successor, which is the smallest key in the right subtree. Copy that successor's key into the node being deleted. Then delete the successor from the right subtree. The successor has no left child, so that second deletion removes a leaf or a node with only a right child.

#### 1.4.2 Graphs

> [!faq]- Differences between a directed graph and an undirected graph?
> In a directed graph an edge runs from one vertex to another in a single direction, so an edge from A to B does not provide a route from B to A. In an undirected graph an edge joins two vertices in both directions.

> [!faq]- A graph has vertices A, B and C. There is an undirected edge between A and B, and an undirected edge between A and C. Write the adjacency matrix with vertices in the order A, B, C?
> Row A is `0 1 1`, row B is `1 0 0`, row C is `1 0 0`. The matrix is symmetric because each undirected edge is stored in both directions.

> [!faq]- Explain why removing a vertex also changes edges that belong to other vertices?
> Every edge has two ends. Removing a vertex removes each edge that touched it, so the neighbouring vertices lose that connection in the adjacency matrix or the adjacency list.

> [!faq]- State the order of a breadth-first traversal from A on an undirected graph where the neighbours of A are B and C, the neighbours of B are A, D and E, and the neighbours of C are A and E. Visit neighbours in alphabetical order?
> The order is A, B, C, D, E. A is visited first. B and C are queued from A. D and E are queued from B. E is already known when C is visited, so it is not queued again.

#### 1.4.2 Hash Tables

> [!faq]- A hash table of size 7 uses `hash(key) = key MOD 7`. The keys `14`, `7` and `10` are inserted, in that order, and collisions are handled by linear probing. State the index of each key?
> `14 MOD 7 = 0`, so 14 is stored at index 0. `7 MOD 7 = 0`, which is occupied, so 7 is stored at the next index, 1. `10 MOD 7 = 3`, which is empty, so 10 is stored at index 3.

> [!faq]- Explain why a hash table can make searching faster than a linear search of the same keys?
> The hash function computes an index from the key, so the search starts at that slot. When collisions are rare it examines one slot, or a short chain, rather than every stored key.

> [!faq]- Linear probing was used to insert several keys that share a hash. One of those keys is deleted by setting its slot to empty. Explain the consequence for a later search?
> A search that is probing past that slot stops when it sees an empty slot, so it can miss a key stored further along the same probe sequence. The deleted slot is marked as deleted, so probing continues, and a later insert is allowed to reuse the slot.

> [!faq]- Describe chaining as a way of handling collisions?
> Each index of the table holds a linked list. A key whose hash selects that index is inserted into the list. A search hashes the key and then walks only that list.

#### 1.4.3 Boolean Algebra

> [!faq]- Simplify $A + A \cdot B$ using Boolean algebra?
> $A + A \cdot B = A(1 + B) = A \cdot 1 = A$ by distribution and the identity $1 + B = 1$.

> [!faq]- State De Morgan's laws?
> $\overline{A + B} = \bar{A} \cdot \bar{B}$ and $\overline{A \cdot B} = \bar{A} + \bar{B}$.

> [!faq]- What is the purpose of a half adder?
> A half adder adds two single bits and produces a sum bit and a carry bit. It has no carry-in, so it is used for the least significant bit of a multi-bit addition.

> [!faq]- How does a full adder differ from a half adder?
> A full adder has three inputs: $A$, $B$ and carry-in. It produces sum and carry-out, so it can be chained to add multi-bit numbers.

> [!faq]- Describe the behaviour of a D-type flip-flop?
> On a clock edge, the D flip-flop copies the value on the $D$ input to the $Q$ output and holds that value until the next triggering clock edge.

> [!faq]- Why are Karnaugh maps useful?
> A Karnaugh map arranges a truth table so adjacent cells differ by one variable, making it easier to spot groups of $1$s and write a simplified sum-of-products expression.

### 1.5 Legal, Moral, Cultural and Ethical Issues

> [!faq]- Name the Act that protects personal data held by organisations?
> The Data Protection Act (DPA) 1998 (OCR naming). Personal data must be obtained and processed fairly/lawfully, for specified purposes, kept accurate, not kept longer than necessary, and kept securely; data subjects have rights such as access and correction.

> [!faq]- Which Act makes unauthorised access to computer systems illegal?
> The Computer Misuse Act 1990 — offences include unauthorised access to computer material, unauthorised access with intent to commit a further offence, and unauthorised modification of computer material.

> [!faq]- Give key points examiners credit for the Copyright, Designs and Patents Act 1988?
> Full name: Copyright, Designs and Patents Act. It gives the author / owner copyright automatically (no need to apply). Others cannot use or distribute the work without permission (can be prosecuted / fined); permission can be granted, bought or licensed. To use images legally: ask the owner, use copyright-free / Creative Commons material, or purchase a licence.

> [!faq]- What does the Regulation of Investigatory Powers Act (RIPA) 2000 allow, and what is one criticism?
> It gives organisations (including Police / security services, and others such as councils) powers to monitor communications and acquire communications data to detect crime / protect national security; encrypted data may require handover of keys. Criticism: seen by some as a “snooper’s charter” when used for minor offences; tension with privacy and end-to-end encryption.

> [!faq]- Explain one ethical concern about automated decision making?
> Decisions that affect people (loans, job shortlists, welfare) may be opaque, biased by training data, or hard to challenge, so individuals can be treated unfairly without meaningful human review.

> [!faq]- Environmental effects of widespread computer use?
> **Environmental effects** — learn several:
> - Energy use of devices and data centres → carbon emissions
> - Electronic waste from frequent hardware replacement
> - Resource mining for components / batteries
> - Cooling water / land use for large data centres
> - Positive angle sometimes credited: dematerialisation (less paper travel) if argued carefully

> [!faq]- Why might character sets and colour paradigms matter culturally?
> Interfaces designed only for one language, script or colour meaning can exclude or confuse users from other cultures (for example red meaning danger in one culture and celebration in another).

## 2 Algorithms and Programming

### 2.1 Computational Thinking

> [!faq]- What is abstraction in computational thinking?
> Abstraction is the removal of unnecessary components / focusing only on necessary components. It simplifies the problem so it is easier to solve, can reduce memory / processing requirements, and lets the programmer focus on core aspects.

> [!faq]- What is decomposition?
> Decomposition is breaking / splitting a problem down into smaller subproblems that can be solved independently (and later combined).

> [!faq]- Benefits and drawbacks of caching?
> **Benefits of caching**
> - Frequently used data retrieved faster from a faster store
> - Reduces load on slower memory / disk / network / origin server
> - Improves responsiveness (CPU cache, browser cache, DNS cache, proxy cache)
>
> **Drawbacks of caching**
> - Cache size is limited
> - Cached copies can become stale / out of date
> - Cache management (invalidation, coherence) adds complexity
> - Extra hardware / memory cost

> [!faq]- What is meant by thinking procedurally?
> Breaking a problem into an ordered sequence of steps and sub-procedures that together produce a solution.

> [!faq]- Give an example of thinking logically in a program?
> Identifying decision points such as `if` / `else` conditions, determining what must be true for each branch, and tracing how those decisions change the flow through the program.

> [!faq]- What is concurrent processing, and when is it appropriate?
> Concurrent processing means parts of a problem / solution are tackled at the same time. It is appropriate when decomposition shows independent components that can run in parallel (e.g. to reduce sorting / processing time), provided synchronisation overhead does not outweigh the benefit.

> [!faq]- Why are reusable components useful when thinking ahead?
> Pre-written, tested modules (functions, libraries, classes) reduce development time, reduce errors, and make future similar problems quicker to solve.

### 2.3 Programming Techniques

> [!faq]- State the three basic programming constructs?
> Sequence, iteration (loops) and branching (selection).

> [!faq]- Advantages of recursion over iteration?
> **Advantages of recursion**
> - Natural fit for self-similar problems (trees, factorial, divide-and-conquer)
> - Often shorter / clearer code that mirrors the mathematical definition
> - Can avoid explicit stack management for tree traversals
>
> **Disadvantages of recursion**
> - Each call uses stack space → risk of stack overflow on deep recursion
> - Often slower / more memory than an equivalent loop
> - Harder to follow / debug for some students
> - Some languages / exam contexts have recursion limits

> [!faq]- Explain the difference between passing a parameter by value and by reference?
> By value, a copy of the data is passed, so changes inside the subroutine do not affect the caller's variable. By reference, the subroutine receives access to the original variable, so changes persist after it returns.

> [!faq]- Why are local variables generally preferred to global variables?
> Local variables limit scope, reduce accidental side effects, make subroutines more self-contained and reusable, and are easier to debug.

> [!faq]- Give two features of an IDE that help debugging?
> Breakpoints to pause execution, and a variable watch / step-through facility to inspect state line by line. (Syntax highlighting and error highlighting also help during development.)

> [!faq]- How do object-oriented techniques support modular programs?
> Classes encapsulate data and methods together, inheritance reuses common behaviour, and polymorphism lets different objects respond to the same message in their own way. See [[1.2.4.e Object-Oriented Programming]].

### 2.4 Computational Methods

> [!faq]- What features make a problem suitable for a computational solution?
> The problem should have clear inputs and outputs, be decomposable into steps, follow defined rules or algorithms, and produce results that a computer can represent and process. It should not rely solely on unstructured human judgement with no decidable criteria.

> [!faq]- What is problem recognition?
> Identifying that there is a problem to be solved, determining exactly what the problem is from a description / scenario, and deciding whether it can be solved with computational methods (including inputs, outputs and known algorithm patterns).

> [!faq]- What is problem decomposition?
> Splitting the problem down into subproblems that can be solved independently (e.g. input requirements, generate options, evaluate, output). Benefits include seeing which parts can run concurrently, identifying reusable elements, splitting work between people, and simplifying writing / testing.

> [!faq]- Explain divide and conquer using merge sort?
> The list is split into halves (divide), each half is sorted recursively (conquer), then the sorted halves are merged (combine). Each subproblem is smaller than the original, until the base case of a single-element list.

> [!faq]- What is backtracking?
> A systematic trial-and-error method: try a candidate choice, go deeper, and if it fails to lead to a solution, undo the choice and try an alternative.

> [!faq]- What is a heuristic? Give one benefit and one limitation?
> **Heuristic**
> A ‘rule of thumb’ / educated guess that finds a solution that is good enough / close to optimal, reducing search time (e.g. estimated distance to goal in A*).
>
> **Benefits**
> - Faster than exhaustive search on large spaces
> - Makes algorithms like A* practical on big maps / graphs
> - Can guide search with domain knowledge
>
> **Limitations**
> - May not find the optimal answer
> - Quality depends on the heuristic; a bad estimate wastes time or misses good paths
> - Needs skill to design; not always available

> [!faq]- What is data mining?
> Analysing patterns and anomalies in large data sets to turn large quantities of data into useful information (often not obvious to a casual reader), used for predictions, targeting, or improving services. It can spot trends but may not explain them; privacy, legality, cost and processing power are common issues.

> [!faq]- How can visualisation help solve a problem?
> A diagram represents the problem. On a route graph, the symbols stand for the addresses or places, and the edges stand for the allowed connections and their costs rather than the physical roads. Say what each part of the drawing stands for in the question. (H446/02 June 2022.)

> [!faq]- Why is performance modelling used, and how is it applied?
> It simulates how the system behaves before it is used under load, because testing the real system would be too expensive, unsafe, or time-critical. Apply it by testing large and small volumes, such as the most deliveries and the most routes, and by modelling how the system scales as use increases. (H446/02 June 2022.)

> [!faq]- What is pipelining as a computational method?
> Breaking a process into stages so that different items can be at different stages at the same time, improving throughput. The papers in this set examine that idea as the processor pipeline in 1.1.1.

### 2.5 Standard Algorithms

> [!faq]- Why is binary search usually preferable to linear search on a large sorted array?
> **Binary search**
> - Halves the search space each step → $O(\log n)$
> - Far fewer comparisons on large $n$ when data is **already sorted**
>
> **Linear search**
> - $O(n)$ — may check every element
> - Works on unsorted data; simple; fine for very small $n$
>
> **Trade-off**
> - Sorting first to enable binary search costs $O(n \log n)$ — only worth it if many searches follow or data stays sorted

> [!faq]- Compare merge sort and quick sort in terms of worst-case time complexity?
> **Merge sort**
> - Always $O(n \log n)$ time (best / average / worst)
> - Stable; needs $O(n)$ extra memory for the merge
> - Predictable — good when worst-case guarantees matter
>
> **Quick sort**
> - Average $O(n \log n)$; worst $O(n^2)$ (e.g. already sorted + poor pivot)
> - Often faster in practice (cache, in-place / low constants)
> - Not stable (typical implementations); pivot choice / randomisation matters
>
> **Also know**
> - Bubble / insertion: $O(n^2)$ typical; insertion adaptive $O(n)$ best on nearly sorted
> - Binary search $O(\log n)$ on sorted data; linear search $O(n)$

> [!faq]- Is bubble sort stable? Is it adaptive?
> Bubble sort is stable if equal elements are not swapped. The basic version is not strongly adaptive, though a flagged variant can stop early on nearly sorted data and then behaves better on almost-sorted lists.

> [!faq]- Describe a depth-first traversal of a tree?
> DFS goes as deep as possible along one branch before backtracking. In a binary tree, a common order is post-order (left, right, root); pre-order and in-order are related depth-first patterns. Implementation often uses a stack or recursion.

> [!faq]- How does breadth-first traversal differ from depth-first?
> BFS visits nodes level by level, using a queue. DFS explores deep paths first, using a stack or recursion.

> [!faq]- When might insertion sort be a better choice than merge sort?
> **Prefer insertion sort when**
> - $n$ is small (low overhead)
> - Data nearly sorted → adaptive best case about $O(n)$
> - Extra $O(n)$ memory of merge sort is undesirable
> - Stability needed and simple code preferred
>
> **Prefer merge sort when**
> - Large $n$ and predictable $O(n \log n)$ required
> - Linked lists / external sorting scenarios
> - Worst-case guarantee matters more than constant factors

### 2.5 Complexity Analysis

> [!faq]- A school stores 500,000 student records in sorted order. The system frequently searches the records using student ID. Explain why binary search would be more suitable than linear search?
> Binary search has logarithmic time complexity, `O(log n)`, whereas linear search has linear time complexity, `O(n)`. Because the data is already sorted and contains a large number of records, binary search can repeatedly halve the search area and therefore requires far fewer comparisons.

> [!faq]- A program contains only 15 unsorted values and performs one search. Explain why a linear search could be suitable?
> Although linear search has `O(n)` complexity, the data set is very small, so the maximum number of comparisons is only 15. Binary search would require the data to be sorted first, so the additional work and complexity may not be worthwhile.

### 2.5 Dijkstra and A*

> [!faq]- Explain why A* might be more suitable than Dijkstra for pathfinding in a computer game?
> **A* advantages (vs Dijkstra) for game pathfinding**
> - Heuristic estimates remaining distance → prioritises promising nodes
> - Often explores fewer nodes → faster on large maps with a clear goal
> - Still optimal if the heuristic is admissible (never overestimates)
>
> **When Dijkstra may still be better**
> - Need distances from one source to **all** nodes (no single goal)
> - No good heuristic available
> - Dijkstra needs no heuristic design

> [!faq]- Explain why Dijkstra's algorithm may be preferable to A* when calculating routes from one server to every other server in a network?
> **Dijkstra advantages here**
> - No specific single destination required — shortest paths from one source to every reachable node
> - No heuristic needed
> - Guarantees optimal distances given non-negative edge weights
>
> **A* notes**
> - Normally aims at one goal; less natural for “all servers” unless repeated per destination
> - Needs a heuristic; overhead if every node is a target anyway
