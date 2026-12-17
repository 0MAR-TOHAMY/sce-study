/* Comparison answers shown as tables.
   Each table uses only the facts in the original answer (data/arch/subject.js);
   a "—" means the original answer says nothing about that cell.
   Key = question id. Rows: [point, A, B, ...], note = Arabic explanation. */
window.TABLES = {
  "arch-l1-0-1": {
    cols: ["Point", "Von Neumann", "Harvard"],
    rows: [
      { c: ["Memory", "One memory for instructions and data", "Separate instruction memory and data memory"], note: "الاتنين على نفس الوصلة في Von Neumann، فواحد بيستنى التاني." },
      { c: ["Bus", "One bus", "Each memory has its own bus"], note: "سلايد 17 فيه الاسم بس، والشرح ده من بره السلايدز." },
      { c: ["Speed", "Slower: the von Neumann bottleneck", "Faster: fetches an instruction and reads data at the same time"], note: "الـ cache الحديثة متقسمة L1-I و L1-D، ودي نفس فكرة Harvard." },
      { c: ["Cost", "Simpler and cheaper", "—"], note: "الـ bottleneck ده العيب الأساسي في Von Neumann." },
    ],
  },
  "arch-l1-0-2": {
    cols: ["Point", "Control flow", "Data flow"],
    rows: [
      { c: ["Execution order", "Program order, selected by the program counter", "As soon as the operands (data) are available"], note: "الـ control flow بيمشي بترتيب البرنامج، والـ data flow بيمشي بجاهزية الـ data." },
      { c: ["Parallelism", "—", "No fixed order, so many instructions can run in parallel"], note: "ده من بره السلايدز، وسلايد 17 فيه الاسم بس." },
    ],
  },
  "arch-l3-0-1": {
    cols: ["Point", "SRAM", "DRAM"],
    rows: [
      { c: ["Storage", "Latches (flip-flops)", "Charge on a capacitor C, through a transistor T acting as a switch"], note: "الـ SRAM زي الفليب فلوب، القيمة ثابتة طول ما فيه كهربا (سلايد 4 و 5)." },
      { c: ["Write", "—", "Switch closed, charge flows from the bit line into C (charged = 1, not charged = 0)"], note: "الـ bit line بتشحن أو بتفضّي الـ capacitor." },
      { c: ["Read", "Sense the output", "Bit line precharged to VDD/2; a sense amplifier detects the small change (Vc > VDD/2 → 1)"], note: "سلايد 6 و 8: الـ sense amplifier بيقيس تغيير صغير جدًا." },
      { c: ["Readout", "Nondestructive", "Destructive: data must be rewritten right after reading"], note: "سلايد 7: الـ flip-flop مثال للـ nondestructive readout." },
      { c: ["Refresh", "Not needed", "Required, because the charge leaks"], note: "دي الكلمتين المفتاحيتين: destructive readout و refresh." },
    ],
  },
  "arch-l4-0-1": {
    cols: ["Point", "DRAM", "SDRAM"],
    rows: [
      { c: ["Timing", "Asynchronous", "Works with a clock, so the CPU knows exactly when data is ready"], note: "سلايد 9." },
      { c: ["Registers", "—", "Synchronous registers on the address inputs and the data inputs/outputs"], note: "سلايد 11." },
      { c: ["Column address", "—", "Column address counter generates consecutive column addresses for the burst"], note: "الـ counter بيعدّ الأعمدة لوحده، فمش محتاج عنوان لكل byte." },
      { c: ["Control logic", "—", "More complex: a mode control word, loaded from the address bus, sets the burst length"], note: "الـ mode word بيحدد الـ burst كام byte." },
      { c: ["Row read", "—", "Whole row read into the I/O logic, then one byte per clock"], note: "سلايد 12 و 13." },
      { c: ["Banks", "—", "Memory divided into banks, allowing overlapped accesses (interleaving)"], note: "سلايد 9." },
    ],
  },
  "arch-l4-2-1": {
    cols: ["Point", "Interleaved memory", "Multi-channel memory"],
    rows: [
      { c: ["Idea", "Spreads consecutive addresses across banks (0 → bank 0, 1 → bank 1, …)", "Adds more channels between main memory and the memory controller"], note: "ده الفرق المطلوب (سلايد 23 و 24)." },
      { c: ["Channels", "Does not add channels", "More channels"], note: "الـ interleaving مابيزوّدش قنوات، بيوزّع العناوين بس." },
      { c: ["Why faster", "Contiguous accesses use all banks at the same time, less waiting for a bank to be ready", "—"], note: "ده سبب السرعة." },
      { c: ["Example", "2 banks, 8-word burst at X: Bank 0 = X, X+2, X+4, X+6; Bank 1 = X+1, X+3, X+5, X+7", "—"], note: "مثال سلايد 24." },
    ],
  },
  "arch-l9-0-1": {
    cols: ["Point", "Hardwired", "Microprogrammed"],
    rows: [
      { c: ["Signals from", "Combinational logic (gates, decoders) + a state register", "Control words (microinstructions) stored in a control memory (ROM), read in sequence"], note: "في الـ hardwired الإشارات متوصلة في الدايرة نفسها، وفي الـ microprogrammed متخزنة في ROM وبنقراها." },
      { c: ["Speed", "Fast", "Slower: each step needs a memory read"], note: "القراية من الـ ROM هي اللي بتبطّأ." },
      { c: ["Modify", "Hard: any change needs a new circuit", "Easy: change the ROM contents"], note: "التعديل في الـ ROM أسهل من إنك تعمل دايرة جديدة." },
      { c: ["Suits", "Simple instruction sets (RISC)", "Complex instruction sets (CISC)"], note: "اربطها: RISC مع hardwired، و CISC مع microprogrammed." },
    ],
  },
  "arch-l10-0-2": {
    cols: ["Point", "Memory-mapped I/O", "Isolated I/O"],
    rows: [
      { c: ["Buses", "Common data, address and control buses for memory and I/O", "Shares address and data buses; separate control lines (memory R/W and I/O R/W)"], note: "الفرق في الـ control lines." },
      { c: ["Address space", "Shared: each interface register has a distinct address", "I/O addresses independent of memory addresses"], note: "الـ I/O في الـ memory-mapped ليها عناوين زي الـ memory." },
      { c: ["Instructions", "Same instructions for memory and I/O", "Special I/O instructions"], note: "الـ isolated ليها instructions منفصلة." },
    ],
  },
  "arch-l10-1-1": {
    cols: ["Point", "Strobe", "Handshaking"],
    rows: [
      { c: ["Control lines", "One line, started by the source or the destination", "Two lines: Request from the initiator, Reply (acknowledge) from the other unit"], note: "الـ strobe خط واحد، والـ handshaking إشارتين." },
      { c: ["Confirmation", "None: neither unit knows the other side finished", "Both units take part in the transfer"], note: "في الـ strobe مفيش تأكيد." },
      { c: ["Strength", "Simple, needs no common clock", "Flexible and reliable"], note: "الـ strobe بسيط، والـ handshaking أضمن." },
      { c: ["Errors", "—", "Time-out detects a faulty unit and can interrupt the CPU for recovery"], note: "الـ time-out بيكتشف العطل." },
    ],
  },
  "arch-l10-1-2": {
    cols: ["Mode", "How it works", "CPU during transfer"],
    rows: [
      { c: ["Programmed I/O", "CPU polls the status register and moves the data itself", "Busy, needlessly"], note: "الـ CPU بيستنى." },
      { c: ["Interrupt-initiated", "Interface sends an interrupt request when the device is ready", "Runs another program"], note: "الجهاز بينادي الـ CPU." },
      { c: ["DMA", "CPU gives the start address and word count; the interface moves data directly to memory over the memory bus", "Only delays its memory operations"], note: "النقل من غير الـ CPU. والـ interface مع الـ DMA في وحدة واحدة = IOP." },
    ],
  },
};
