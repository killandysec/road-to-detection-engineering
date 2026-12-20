# Road to HTB CDEP

DE&TH DIARIES · Andy · Edition 2.1 · December 19, 2026

A 28-stage study plan for HTB Certified Detection Engineering Principal. Follow all 13 path modules in order, with three full HTB prep modules, free readings and a timed practice report.

Work on one stage at a time. Skip a review if you already know the material. Finish each full prep module and each path module at 100% in Academy.

The Purple introduction is required for the range. HTB recommends the background for modules 05, 09 and 12. This guide includes all three courses in full. They are separate from the 13 modules required for exam entry. The free readings cover selected concepts. HTB labs and TrainSec videos require separate access.

[Official path](https://academy.hackthebox.com/path/preview/detection-engineer) · [Exam rules](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal) · [HTB study estimates](https://help.hackthebox.com/en/articles/12741910-academy-modules-paths)

## What changed

- Complete three full Academy modules before CDEP 05, 09 and 12. The short checks still help you review the material before each course.
- The three modules add 82 sections and an estimated 95 hours, or 19 five-hour study days.
- Your saved stages stay checked in this browser. The new stages start unchecked. The official CDEP path still has 13 modules and 250 sections.

## Study plan

Allow 1,295–1,595 hours through the mock report. That works out to 259–319 five-hour study days. At five hours every day, the midpoint is 289 days, or about nine and a half months.

HTB estimates 600 hours for the official path. My original 1,200–1,500 hours already included that path, foundations, practice, review and the mock report. The three full modules add 7, 32 and 56 hours. Academy counts each estimated day as eight hours.

For a January 4, 2027 start, daily study puts the mock report between September 19 and November 18. Studying Monday through Saturday moves that window to November 1, 2027 through January 10, 2028. Reserve separate time for the exam, grading and any retake.

Spend two hours learning, two practicing the same material and one checking your work. Recalculate after stages 06, 08, 12, 18, 21 and 22 using your actual hours.

## Track your progress

Mark a review complete when you can pass its check. For a full prep or path module, wait until Academy shows 100%. Only the 13 modules labeled HTB 01–13 count toward the official path.

- [ ] 01 · Intro to Academy’s Purple Modules — Required before the range
- [ ] 02 · Detection & OpSec Cyber Range — HTB 01 · 9 sections
- [ ] 03 · C · Build and debug a log counter — Study prep
- [ ] 04 · C++ · References, lifetime and dispatch — Study prep
- [ ] 05 · x86-64 assembly and calling conventions — Study prep
- [ ] 06 · Windows foundations and WinDbg — Study prep
- [ ] 07 · Introduction to Detection Engineering — HTB 02 · 29 sections
- [ ] 08 · Introduction to Dynamic Analysis with WinDbg — HTB 03 · 15 sections
- [ ] 09 · Windows processes, memory and APIs — Study prep
- [ ] 10 · Process Injection Attacks and Detection — HTB 04 · 31 sections
- [ ] 11 · Linux processes, GDB and memory — Study prep
- [ ] 12 · Stack-Based Buffer Overflows on Linux x86 — Full HTB prep · 13 sections · 7 hours
- [ ] 13 · Linux Process Injections & Detections — HTB 05 · 20 sections
- [ ] 14 · Windows Low Level Detectability — HTB 06 · 17 sections
- [ ] 15 · Windows security and access decisions — Study prep
- [ ] 16 · Detecting Access Token Manipulation Attacks — HTB 07 · 17 sections
- [ ] 17 · Windows API Monitoring and Hooking — HTB 08 · 12 sections
- [ ] 18 · Windows Privilege Escalation — Full HTB prep · 33 sections · 32 hours
- [ ] 19 · Privilege Escalation Tradecraft Analysis — HTB 09 · 24 sections
- [ ] 20 · Persistence Tradecraft Analysis — HTB 10 · 18 sections
- [ ] 21 · WMI Tradecraft Analysis — HTB 11 · 12 sections
- [ ] 22 · Active Directory Enumeration & Attacks — Full HTB prep · 36 sections · 56 hours
- [ ] 23 · Credential Access Tradecraft Analysis — HTB 12 · 21 sections
- [ ] 24 · Windows kernel mechanisms — Study prep
- [ ] 25 · Windows I/O and drivers — Study prep
- [ ] 26 · Windows Kernel Telemetry & Detection Techniques — HTB 13 · 25 sections
- [ ] 27 · Investigate an unfamiliar case — Practice
- [ ] 28 · CDEP exam and professional report — Certification

## Start in the range

### 01 · Intro to Academy’s Purple Modules

*Required before the range*

HTB requires this introduction before the range. It sits outside the 13 modules that count toward the certification.

**Check your SOC fundamentals** · Take one alert you have worked. Name the source, show why it matched and explain one harmless alternative. HTB assumes SOC Analyst knowledge. You can skip familiar topics, and passing CDSA is optional.

[Sigma documentation](https://sigmahq.io/docs/) · [SOC Analyst background · HTB](https://academy.hackthebox.com/path/preview/soc-analyst)

**Complete the introduction** · Check your progress in Academy. Work through sections 1–8 for the introduction and Windows, 9–13 for Linux and 14 for file transfer. If Academy already shows completion, go to the range.

[Open the Purple introduction](https://academy.hackthebox.com/course/preview/intro-to-academys-purple-modules) · [HTB prerequisite notice](https://academy.hackthebox.com/course/preview/detection--opsec-cyber-range)

**Practice check** · You can locate a Windows event, a Linux log and a network capture in the lab, then explain which tool you would use to inspect each.

### 02 · Detection & OpSec Cyber Range

*HTB 01 · 9 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/detection--opsec-cyber-range)

Follow one ordinary event from a lab machine into the SIEM. Record the event time, ingestion time and an identifier you can match across sources.

**Compare the two hosts** · Use one Windows record and one Linux record. Mark which fields came from the host and which the collector added.

[Microsoft Sysmon events](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon)

**After the range · Python** · Read a CSV file in Python. Count events by host, flag a malformed row and explain how bytes become text. If you need syntax practice, HTB Python sections 3–5 cover variables, conditions, loops and functions.

[Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries) · [Decode bytes](https://docs.python.org/3/library/stdtypes.html#bytes.decode) · [Reading files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files) · [Exceptions](https://docs.python.org/3/tutorial/errors.html#handling-exceptions) · [CSV reader](https://docs.python.org/3/library/csv.html#csv.DictReader) · [Introduction to Python 3 · HTB](https://academy.hackthebox.com/course/preview/introduction-to-python-3)

**Practice data · events.csv** · Save these five invented rows with their header. Count records only when the host is present. Keep the final row in a separate error count.

~~~csv
host,app,review
FIN-7,reporter,1
FIN-7,editor,0
OPS-2,viewer,0
FIN-7,reporter,1
,reporter,1
~~~

**Check your count** · FIN-7 has three rows. OPS-2 has one. One row lacks a host. Two valid rows carry the review flag. The repeated entry is a record, and the data gives us no way to tell whether it represents a second action.

**Practice check** · Show the raw event and the matching search result. Explain one way the search could miss it.

## Read the code

### 03 · C · Build and debug a log counter

*Study prep*

Use the 19 Learn-C exercises below. The numbers restart in the Advanced menu.

**Learn the Basics · 01–10** · Finish each exercise before opening the next.

[01 · Hello, World!](https://www.learn-c.org/en/Hello,_World!) · [02 · Variables and Types](https://www.learn-c.org/en/Variables_and_Types) · [03 · Arrays](https://www.learn-c.org/en/Arrays) · [04 · Multidimensional Arrays](https://www.learn-c.org/en/Multidimensional_Arrays) · [05 · Conditions](https://www.learn-c.org/en/Conditions) · [06 · Strings](https://www.learn-c.org/en/Strings) · [07 · For loops](https://www.learn-c.org/en/For_loops) · [08 · While loops](https://www.learn-c.org/en/While_loops) · [09 · Functions](https://www.learn-c.org/en/Functions) · [10 · Static](https://www.learn-c.org/en/Static)

**Advanced · 01–05 and 09–12** · Skip recursion, linked lists and binary trees for this pass.

[01 · Pointers](https://www.learn-c.org/en/Pointers) · [02 · Structures](https://www.learn-c.org/en/Structures) · [03 · Function arguments by reference](https://www.learn-c.org/en/Function_arguments_by_reference) · [04 · Dynamic allocation](https://www.learn-c.org/en/Dynamic_allocation) · [05 · Arrays and Pointers](https://www.learn-c.org/en/Arrays_and_Pointers) · [09 · Unions](https://www.learn-c.org/en/Unions) · [10 · Pointer Arithmetics](https://www.learn-c.org/en/Pointer_Arithmetics) · [11 · Function Pointers](https://www.learn-c.org/en/Function_Pointers) · [12 · Bitmasks](https://www.learn-c.org/en/Bitmasks)

**Build it locally** · Use the four valid rows from stage 02 as an array of records. Count the review flags. Follow the C build example, then use Locals and the call stack in the debugger. Explain what the compiler and linker produced.

[Compile a C program](https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line) · [Visual Studio debugger](https://learn.microsoft.com/en-us/visualstudio/debugger/getting-started-with-the-debugger-cpp)

**Practice check** · Build a small program that passes a record by pointer and counts rows with a chosen flag. Predict the result, inspect the counter in a debugger, change the condition and rerun.

**Optional references and paid alternatives** · [CS50 Week 2 · Compiling](https://cs50.harvard.edu/x/notes/2/#compiling) · [CS50 Week 4 · Memory](https://cs50.harvard.edu/x/notes/4/#memory)

### 04 · C++ · References, lifetime and dispatch

*Study prep*

Read the selected LearnCpp lessons in order. For each group, predict what a short example will print before you run it.

**12–13 · References and members** · Follow one value through a reference and a pointer.

[12.2 · Value categories, lvalues and rvalues](https://www.learncpp.com/cpp-tutorial/value-categories-lvalues-and-rvalues/) · [12.3 · Lvalue references](https://www.learncpp.com/cpp-tutorial/lvalue-references/) · [12.4 · References to const](https://www.learncpp.com/cpp-tutorial/lvalue-references-to-const/) · [12.5 · Passing a reference](https://www.learncpp.com/cpp-tutorial/pass-by-lvalue-reference/) · [12.6 · Passing a const reference](https://www.learncpp.com/cpp-tutorial/pass-by-const-lvalue-reference/) · [13.12 · Member access through pointers](https://www.learncpp.com/cpp-tutorial/member-selection-with-pointers-and-references/)

**14–15 · Construction and lifetime** · Predict the order in which two objects leave nested scopes. Log construction and destruction, then run the program. Use 15.4 for an introduction or 19.3 for a closer look.

[14.2 · Classes](https://www.learncpp.com/cpp-tutorial/introduction-to-classes/) · [14.3 · Member functions](https://www.learncpp.com/cpp-tutorial/member-functions/) · [14.4 · Const objects and methods](https://www.learncpp.com/cpp-tutorial/const-class-objects-and-const-member-functions/) · [14.5 · Access control](https://www.learncpp.com/cpp-tutorial/public-and-private-members-and-access-specifiers/) · [14.9 · Constructors](https://www.learncpp.com/cpp-tutorial/introduction-to-constructors/) · [14.10 · Member initialization lists](https://www.learncpp.com/cpp-tutorial/constructor-member-initializer-lists/) · [15.1 · The hidden `this` pointer](https://www.learncpp.com/cpp-tutorial/the-hidden-this-pointer-and-member-function-chaining/) · [15.4 · Destructors (if needed)](https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/) · [19.3 · Destructors (reference)](https://www.learncpp.com/cpp-tutorial/destructors/)

**24–25 · Inheritance and dispatch** · Compare calls with and without a virtual method.

[24.1 · Inheritance concepts](https://www.learncpp.com/cpp-tutorial/introduction-to-inheritance/) · [24.2 · Base and derived classes](https://www.learncpp.com/cpp-tutorial/basic-inheritance-in-c/) · [25.1 · Base pointers and references](https://www.learncpp.com/cpp-tutorial/pointers-and-references-to-the-base-class-of-derived-objects/) · [25.2 · Virtual functions and polymorphism](https://www.learncpp.com/cpp-tutorial/virtual-functions/) · [25.3 · Recognize override and final](https://www.learncpp.com/cpp-tutorial/the-override-and-final-specifiers-and-covariant-return-types/) · [25.5 · Early and late binding](https://www.learncpp.com/cpp-tutorial/early-binding-and-late-binding/) · [25.6 · Virtual tables](https://www.learncpp.com/cpp-tutorial/the-virtual-table/)

**Practice check** · Explain when an object is destroyed, whether a function receives a copy or a reference, and which method runs through a base reference.

### 05 · x86-64 assembly and calling conventions

*Study prep*

First check that you can navigate a Linux shell, read permissions and run a program you wrote. Choose one assembly course.

**Check the shell** · If you need a refresher, cover files, processes, permissions and basic connectivity before assembly.

[Linux Fundamentals · HTB](https://academy.hackthebox.com/course/preview/linux-fundamentals) · [Networking · HTB](https://academy.hackthebox.com/course/preview/introduction-to-networking)

**Choose one route** · HTB recommends its Assembly module. Focus on architecture and data (1–5), the debugger (6–9), control flow (10–15) and calls (16–20). Finish through section 24 if taking the module. OST2 Arch1001 is a free alternative for these fundamentals.

[Intro to Assembly Language · HTB](https://academy.hackthebox.com/course/preview/intro-to-assembly-language) · [OST2 Arch1001 · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch1001_x86-64_Asm%2B2021_v1/about)

**Compare calling conventions** · Use the Microsoft parameter passing and return value sections to check how the Windows example differs from the Linux example.

[Microsoft · x64 calling convention](https://learn.microsoft.com/en-us/cpp/build/x64-calling-convention?view=msvc-170)

**Practice check** · Match the inputs, branch, return value and stack frame of your C function to its compiled representation on Windows and Linux.

### 06 · Windows foundations and WinDbg

*Study prep*

Follow the free readings in order, or use the corresponding Windows Internals Day 1 chapters.

**Core Concepts** · Start with process identity, thread state and virtual memory.

[Processes and Threads](https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads) · [Virtual Address Space](https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space)

**System Architecture** · Read the two user-mode paragraphs in Libraries and Headers. Sketch where a Windows API request crosses into the OS.

[User Mode and Kernel Mode](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode) · [Libraries and Headers](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/libraries-and-headers)

**Using WinDbg · Miscellaneous Topics** · Use the Notepad example. Identify the process, its session and what a handle refers to.

[first WinDbg example with Notepad](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windbg#open-notepad-and-attach-windbg) · [Handles and Objects](https://learn.microsoft.com/en-us/windows/win32/sysinfo/handles-and-objects) · [session IDs](https://learn.microsoft.com/en-us/windows/win32/termserv/terminal-services-sessions)

**Windows command line** · List your project directory, read the CSV in PowerShell and make a Windows build of your counter. Keep that file for stage 07.

[Windows commands](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands) · [Compile a C program](https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line)

**Practice check** · Pick a familiar application and identify a process, one of its threads, a handle and a loaded module. Explain what is visible in user mode.

**Optional references and paid alternatives** · [TrainSec · Windows Internals Day 1](https://trainsec.net/courses/windows-internals-day-1/)

## Detection and analysis

### 07 · Introduction to Detection Engineering

*HTB 02 · 29 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/introduction-to-detection-engineering)

Build a detection from a behavior and state exactly which fields it needs. Pause before section 9 for the first decompiler example.

**Sections 1–8** · Choose a behavior from the range. Write a detection hypothesis and identify where the necessary event is produced.

[Sigma rule documentation](https://sigmahq.io/docs/)

**Before section 9 · PE and disassembly** · Open your own compiled counter in Ghidra or IDA Free. Locate a section, an imported function and a reference to a string. Follow one decision back to your source. For Ghidra, read Import Program, CodeBrowser Layout and Basic CodeBrowser Navigation.

[Microsoft · PE format](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format) · [Ghidra beginner guide](https://ghidra.re/ghidra_docs/GhidraClass/Beginner/Introduction_to_Ghidra_Student_Guide.html) · [OST2 Dbg1101 · IDA](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1101_IntroIDA%2B2024_v1/about)

**Sections 9–27** · Compare static observations with runtime evidence. A function listed in a file does not prove it ran. Record what confirmed or contradicted your hypothesis.

**Before section 28 · First COM check** · Sketch a client, an object and an interface. Identify the caller and what would show the result of its request.

[COM objects and interfaces](https://learn.microsoft.com/en-us/windows/win32/com/com-objects-and-interfaces)

**Sections 28–29** · Finish the lessons and assessments. Tune your rule once and rerun all three tests. For a small example, compare the flagged reporter record from stage 02 with the editor record and the row missing its host.

**Practice check** · Save a rule with a positive example, a harmless lookalike and a record missing a field. Explain all three outcomes and one remaining blind spot.

### 08 · Introduction to Dynamic Analysis with WinDbg

*HTB 03 · 15 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/introduction-to-dynamic-analysis-with-windbg)

Use the Academy WinDbg exercises to connect a function call with its arguments, stack and result.

**Before section 8** · The lesson uses IDA. If you chose Ghidra earlier, practice finding a function, an import and a cross-reference in IDA Free with your own program.

[IDA · Subviews essentials](https://docs.hex-rays.com/user-guide/user-interface/menu-bar/view/open-subviews) · [Introductory IDA](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1101_IntroIDA%2B2024_v1/about) · [Microsoft · Get started with Windows debugging](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windows-debugging)

**Practice check** · Explain an unfamiliar debugger stop without the walkthrough. Identify the thread, caller, arguments and result you can actually support.

### 09 · Windows processes, memory and APIs

*Study prep*

Work through Day 2 and the selected Day 4 topics. Then test what you learned in a small Windows program.

**Day 2 · Process Fundamentals** · Distinguish debugger records for a process and a thread.

[Thread and Process Data](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/threads-and-processes#thread-and-process-data)

**Process Creation and Termination** · Follow startup attributes, DLL linking and exit.

[process creation](https://learn.microsoft.com/en-us/windows/win32/procthread/creating-processes) · [process startup attributes](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-startupinfoexw) · [Types of Dynamic Linking](https://learn.microsoft.com/en-us/windows/win32/dlls/about-dynamic-link-libraries#types-of-dynamic-linking) · [How Processes Are Terminated](https://learn.microsoft.com/en-us/windows/win32/procthread/terminating-a-process#how-processes-are-terminated)

**Threads Fundamentals · Thread Scheduling** · Compare ready, running and waiting. Identify which thread owns a stack.

[Thread Stack Size](https://learn.microsoft.com/en-us/windows/win32/procthread/thread-stack-size) · [Scheduling](https://learn.microsoft.com/en-us/windows/win32/procthread/scheduling) · [Context Switches](https://learn.microsoft.com/en-us/windows/win32/procthread/context-switches)

**Day 4 · Memory Fundamentals** · Compare free, reserved and committed pages.

[Page State table](https://learn.microsoft.com/en-us/windows/win32/memory/page-state)

**Sharing and Protection** · Explain how a write can change what two processes share.

[Memory Protection](https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection) · [Copy-on-Write Protection](https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection#copy-on-write-protection) · [Loading Applications and DLLs](https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection#loading-applications-and-dlls)

**Virtual Address Translation · Memory Mapped Files** · Use the address diagrams and the first paragraphs on page faults. Distinguish a file offset from a mapped address.

[Virtual Address Spaces](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/virtual-address-spaces) · [Working Set](https://learn.microsoft.com/en-us/windows/win32/memory/working-set) · [File Mapping](https://learn.microsoft.com/en-us/windows/win32/memory/file-mapping)

**Win32 practice** · Use your program to display its own process ID and read the CSV from stage 02. Compare a valid filename with a missing one. Check return values and close the file handle you own.

[Current process ID](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-getcurrentprocessid) · [Last-error code](https://learn.microsoft.com/en-us/windows/win32/debug/last-error-code) · [CloseHandle](https://learn.microsoft.com/en-us/windows/win32/api/handleapi/nf-handleapi-closehandle)

**Practice check** · Explain which operation succeeded, which failed, which resource your code owns and when that resource is released.

**Optional references and paid alternatives** · [TrainSec · Windows Internals Day 2](https://trainsec.net/courses/windows-internals-day-2/) · [TrainSec · Windows Internals Day 4](https://trainsec.net/courses/windows-internals-day-4/) · [TrainSec · Windows System Programming](https://trainsec.net/courses/windows-system-programming-bundle/)

### 10 · Process Injection Attacks and Detection

*HTB 04 · 31 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/process-injection-attacks-and-detection)

Use the Windows lab evidence to separate a capability in a file from an action performed by a running process.

**Evidence check** · For one detection, explain which memory or process observation matters and which benign activity could resemble it.

**Practice check** · Produce a timeline with the process identity, one corroborating record and one conclusion the records cannot establish.

## Linux and visibility

### 11 · Linux processes, GDB and memory

*Study prep*

Use the free reading groups below in order, or the corresponding TrainSec Linux modules. Read the named sections and the opening description of each manual page.

**2 · The Syscall Interface and ELF** · Distinguish a system call, an executable header and a dynamic linker.

[syscalls(2)](https://man7.org/linux/man-pages/man2/syscalls.2.html#DESCRIPTION) · [elf(5)](https://man7.org/linux/man-pages/man5/elf.5.html#DESCRIPTION) · [ld.so(8)](https://man7.org/linux/man-pages/man8/ld.so.8.html#DESCRIPTION)

**3 · Processes** · Follow process creation, execution and waiting. Find the process record in the sample.

[OSTEP §§5.1–5.4](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) · [§1.1 of the /proc guide](https://docs.kernel.org/filesystems/proc.html#process-specific-subdirectories)

**4 · File Descriptors and I/O** · Distinguish an open file from a mapped region. Check what is buffered.

[file descriptors](https://man7.org/linux/man-pages/man5/proc_pid_fd.5.html#DESCRIPTION) · [memory maps](https://man7.org/linux/man-pages/man5/proc_pid_maps.5.html#DESCRIPTION) · [buffered I/O](https://man7.org/linux/man-pages/man3/stdio.3.html#DESCRIPTION) · [pipes](https://man7.org/linux/man-pages/man7/pipe.7.html#DESCRIPTION)

**6 · GDB for Windows Debugger Users** · Read the sample session and the opening of §4.10. Compare the selected thread and stack with WinDbg.

[GDB §1 · A Sample Session](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html) · [§4.10 · Multiple Threads](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Threads.html)

**8 · Threads and Synchronization** · Explain what threads share and what a lock protects.

[pthreads(7)](https://man7.org/linux/man-pages/man7/pthreads.7.html#DESCRIPTION) · [OSTEP §§27.3–27.4 · Locks and Condition Variables](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-api.pdf)

**9 · Memory Management** · Follow a file mapping and explain why a page might be absent from physical memory.

[Virtual Memory Primer](https://docs.kernel.org/admin-guide/mm/concepts.html#virtual-memory-primer) · [mmap(2)](https://man7.org/linux/man-pages/man2/mmap.2.html#DESCRIPTION) · [Anonymous Memory](https://docs.kernel.org/admin-guide/mm/concepts.html#anonymous-memory) · [Reclaim](https://docs.kernel.org/admin-guide/mm/concepts.html#reclaim) · [OOM Killer](https://docs.kernel.org/admin-guide/mm/concepts.html#oom-killer)

**Quick check before stage 12** · Check that you can distinguish local data, a call frame and a memory error in a report from your own program. Separate the observed failure from the suspected cause.

[GDB §8.2 · Backtraces](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html) · [AddressSanitizer · Reading reports](https://clang.llvm.org/docs/AddressSanitizer.html)

**Practice check** · On a sample crash report, identify the current frame and its caller. Explain why a memory fault alone cannot tell you what caused it.

**Optional references and paid alternatives** · [TrainSec · Linux Internals for Windows Professionals](https://trainsec.net/courses/linux-internals-for-windows-professionals/) · [The Linux Programming Interface · book](https://man7.org/tlpi/)

### 12 · Stack-Based Buffer Overflows on Linux x86

*Full HTB prep · 13 sections · 7 hours*

Finish all 13 sections, exercises and assessments in Academy before CDEP 05 · Linux Process Injections & Detections.

**Why this comes next** · HTB recommends this module as background for CDEP 05. This plan includes the full course. Academy estimates 7 hours.

[HTB · CDEP 05 prerequisites](https://academy.hackthebox.com/course/preview/linux-process-injections--detections)

**Completion check** · Academy shows 100% completion for Stack-Based Buffer Overflows on Linux x86.

### 13 · Linux Process Injections & Detections

*HTB 05 · 20 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/linux-process-injections--detections)

Read the Linux evidence in the context of a specific process and point in time. Compare the executable on disk with its memory map.

**Check your evidence** · Track process identity across the case. Distinguish a missing field from a field with a recorded negative value.

**Practice check** · Explain why a mapped region deserves attention, show a corroborating observation and identify a plausible benign explanation.

### 14 · Windows Low Level Detectability

*HTB 06 · 17 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/windows-low-level-detectability)

Return to Windows and trace one application action through the API, the sensor and the resulting event.

**Practice check** · Show where context was lost and what a second source could establish. Explain the difference between a failed operation and missing telemetry.

## Identity and APIs

### 15 · Windows security and access decisions

*Study prep*

Use the security chapters of Windows Internals Day 5 now. Leave the I/O chapters until stage 25.

**Security in Detail** · Read through Local Security Authority, then the UAC sign-in process. Separate authentication from authorization.

[Windows Authentication Architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [UAC · Sign-in process](https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works#sign-in-process) · [Access Control Model](https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-model)

**Securing Objects** · Identify the security identifier, token and privilege. Compare the security descriptor with the result of the access check.

[SIDs](https://learn.microsoft.com/en-us/windows/win32/secauthz/security-identifiers) · [token contents](https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens#access-token-contents) · [privileges](https://learn.microsoft.com/en-us/windows/win32/secauthz/privileges) · [security descriptors](https://learn.microsoft.com/en-us/windows/win32/secauthz/security-descriptors) · [How AccessCheck Works](https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object)

**Other Security Features** · Stop after the integrity labels section.

[Mandatory Integrity Control](https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control) · [Integrity Labels](https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control#integrity-labels)

**Practice check** · Given a sample access decision, identify the caller, target, requested right and outcome. Explain how an integrity policy can affect it.

**Optional references and paid alternatives** · [TrainSec · Windows Internals Day 5](https://trainsec.net/courses/windows-internals-day-5/)

### 16 · Detecting Access Token Manipulation Attacks

*HTB 07 · 17 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/detecting-access-token-manipulation-attacks)

Compare identity evidence before and after one operation. Decide which identity the system actually evaluated.

**When the identity is unclear** · Compare a primary token with a thread impersonation token. Record what you observed and what remains unknown.

[Microsoft · Access tokens](https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens)

**Practice check** · Show which account owned the process, which identity acted and which record supports your conclusion.

### 17 · Windows API Monitoring and Hooking

*HTB 08 · 12 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/windows-api-monitoring-and-hooking)

Compare what an API monitor records with what the operating system reports. Identify the request, return value and outcome separately.

**Before module 09 · COM** · Sketch a client, a component and an interface. Distinguish a class identifier from an interface identifier, then explain what activation means. Identify the caller separately from the component.

[COM clients and servers](https://learn.microsoft.com/en-us/windows/win32/com/com-clients-and-servers) · [COM objects and interfaces](https://learn.microsoft.com/en-us/windows/win32/com/com-objects-and-interfaces)

**Quick check before stage 18** · Given an access record, distinguish group membership, an enabled privilege and a permission on the target. State which evidence supports a change of authority.

[Privileges](https://learn.microsoft.com/en-us/windows/win32/secauthz/privileges) · [Access checks](https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object)

**Practice check** · Show two requests that look similar at entry but have different outcomes. Explain how that affects your detection.

## Windows investigations

### 18 · Windows Privilege Escalation

*Full HTB prep · 33 sections · 32 hours*

Finish all 33 sections, exercises and assessments in Academy before CDEP 09 · Privilege Escalation Tradecraft Analysis.

**Why this comes next** · HTB recommends this module as background for CDEP 09. This plan includes the full course. Academy estimates 32 hours (4 days × 8 hours).

[HTB · CDEP 09 prerequisites](https://academy.hackthebox.com/course/preview/privilege-escalation-tradecraft-analysis)

**Completion check** · Academy shows 100% completion for Windows Privilege Escalation.

### 19 · Privilege Escalation Tradecraft Analysis

*HTB 09 · 24 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/privilege-escalation-tradecraft-analysis)

Compare the security context at the beginning and end of a Windows investigation. Reconcile token evidence with the observed result.

**Practice check** · Write a finding that distinguishes a request for more access from a confirmed change. Name the record that supports it.

### 20 · Persistence Tradecraft Analysis

*HTB 10 · 18 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/persistence-tradecraft-analysis)

Build a timeline that separates a change in configuration, the next launch and the observed outcome. Include a legitimate maintenance case.

**Before module 11 · PowerShell and WMI** · Select two properties from an object before formatting it. In a WMI audit example, identify the namespace, provider and client. Correlate operation IDs, then decide whether a completion event exists.

[PowerShell objects](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/03-discovering-objects) · [WMI architecture](https://learn.microsoft.com/en-us/windows/win32/wmisdk/wmi-architecture) · [Tracing WMI activity](https://learn.microsoft.com/en-us/windows/win32/wmisdk/tracing-wmi-activity)

**Practice check** · Demonstrate how you would distinguish a configured item from one that actually ran.

### 21 · WMI Tradecraft Analysis

*HTB 11 · 12 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/wmi-tradecraft-analysis)

Trace a management request from the client to the provider. Compare normal administration with the activity under review.

**Quick check before stage 22** · Draw the account domain, resource domain and direction of trust. Explain what a successful sign-in proves and which separate record would show access to a resource.

[AD logical model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model) · [Authentication and domain trusts](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-concepts) · [Permissions and inheritance](https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control)

**Practice check** · Explain the purpose of a WMI event subscription, identify the records supporting attribution and document one uncertainty.

### 22 · Active Directory Enumeration & Attacks

*Full HTB prep · 36 sections · 56 hours*

Finish all 36 sections, exercises and assessments in Academy before CDEP 12 · Credential Access Tradecraft Analysis.

**Why this comes next** · HTB recommends this module as background for CDEP 12. This plan includes the full course. Academy estimates 56 hours (7 days × 8 hours).

[HTB · CDEP 12 prerequisites](https://academy.hackthebox.com/course/preview/credential-access-tradecraft-analysis)

**Completion check** · Academy shows 100% completion for Active Directory Enumeration & Attacks.

### 23 · Credential Access Tradecraft Analysis

*HTB 12 · 21 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/credential-access-tradecraft-analysis)

Correlate domain and endpoint records. Separate validation, creation of a session and access to a resource.

**Check the timeline** · Normalize timestamps and account identifiers before correlating events. Include one explanation for an expected record being absent.

**Practice check** · Write the strongest conclusion supported by the evidence, then identify which additional event would change your assessment.

## Kernel telemetry

### 24 · Windows kernel mechanisms

*Study prep*

Use the selected Day 3 chapters to connect a kernel observation to a searchable event.

**Interrupts · Exceptions** · Distinguish interrupt delivery, interrupt request levels, deferred work and exception handling.

[Interrupt Service Routines](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-interrupt-service-routines) · [Managing Hardware Priorities](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/managing-hardware-priorities) · [Introduction to DPCs](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-dpcs) · [Structured Exception Handling](https://learn.microsoft.com/en-us/windows/win32/debug/structured-exception-handling)

**Object Management · Synchronization** · Compare an object with a handle. Read the event, mutex and semaphore rows in the synchronization table.

[Object Manager](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/windows-kernel-mode-object-manager) · [About Synchronization](https://learn.microsoft.com/en-us/windows/win32/sync/about-synchronization) · [Synchronization Objects](https://learn.microsoft.com/en-us/windows/win32/sync/synchronization-objects)

**More Mechanisms · ETW** · Read the controller, provider, consumer and missing events sections.

[About Event Tracing](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing) · [Controllers](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#controllers) · [Providers](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#providers) · [Consumers](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#consumers) · [Missing Events](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#missing-events)

**Practice check** · Draw the path from provider to consumer. Give one collection failure and one query mistake that could hide a real event.

**Optional references and paid alternatives** · [TrainSec · Windows Internals Day 3](https://trainsec.net/courses/windows-internals-day-3/)

### 25 · Windows I/O and drivers

*Study prep*

Return to the remaining Day 5 chapters. Follow a normal file read from request to completion.

**I/O System Basics** · Identify the I/O manager and driver roles.

[Overview of the Windows I/O Model](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/overview-of-the-windows-i-o-model) · [What is a Driver?](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-)

**I/O Request Packets** · Follow the IRP diagram, then read how the packet carries the request.

[I/O Request Packets](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets) · [Passing an IRP Down the Device Stack](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets#passing-an-irp-down-the-device-stack) · [IRPs Are Self-Contained](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets#irps-are-self-contained)

**Devices and Drivers** · Compare file, device and driver objects. Explain why an initial response may precede completion.

[Supporting Asynchronous I/O](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/supporting-asynchronous-i-o) · [Object-Based](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/object-based)

**Practice check** · Draw the request through the device stack. Point to the evidence that would prove completion, especially for asynchronous I/O.

**Optional references and paid alternatives** · [TrainSec · Windows Internals Day 5](https://trainsec.net/courses/windows-internals-day-5/)

### 26 · Windows Kernel Telemetry & Detection Techniques

*HTB 13 · 25 sections* · [Open module in Academy](https://academy.hackthebox.com/course/preview/windows-kernel-telemetry--detection-techniques)

Reconcile two observations of the same event. Check the event version, provider, collection settings, decoding and query assumptions.

**Before leaving Academy** · Check the path dashboard for all 13 modules and their required exercises and assessments.

[Official Detection Engineer path](https://academy.hackthebox.com/path/preview/detection-engineer)

**Practice check** · Explain one visibility limit and demonstrate how you validated it. Save a finding another analyst can reproduce.

## Rehearsal and exam

### 27 · Investigate an unfamiliar case

*Practice*

Choose one authorized practice case you have never seen. This two-session rehearsal is a study exercise. HTB’s actual exam uses a different clock.

**Session 1 · Five hours** · Write down the scope and questions before reviewing the evidence. Build a timeline, map behaviors to ATT&CK and record your sources. Begin the report as you investigate.

[HTB Sherlocks overview](https://help.hackthebox.com/en/articles/8570249-how-to-play-sherlocks) · [MITRE ATT&CK](https://attack.mitre.org/matrices/enterprise/)

**Session 2 · Five hours** · Test one detection with a match, a benign lookalike and a missing field. Record expected and actual outcomes. Tune once, rerun and document the remaining limits. Save your report before the timer runs out and before reading a solution.

**Readiness check** · For each finding include scope, event time, evidence, reasoning, detection opportunity and recommended action. Check the current HTB instructions, voucher expiry and exam dates.

[HTB assessment criteria](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal)

**Practice check** · Another analyst can reproduce the findings and distinguish direct evidence from inference. If they cannot, revise your weakest finding and repeat the check.

### 28 · CDEP exam and professional report

*Certification*

HTB requires 100% completion of the Detection Engineer path and a valid exam voucher. Check Academy for the current terms before entering.

**Enter the exam** · Read the letter of engagement, record the exact deadline and use the provided template. Document evidence and detection opportunities from the start.

**One ten-day window** · The practical work and report upload share the same ten days from exam entry. Passing requires enough points and a professional report. Missing the report deadline forfeits the retake.

**Results and retake** · HTB allows up to 20 business days for grading. If eligible, start the retake within 14 days of receiving feedback. The retake has its own ten-day window.

[Official CDEP exam rules](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal) · [HTB · Academy certifications](https://help.hackthebox.com/en/articles/12741732-academy-certifications)

**Practice check** · Save confirmation of the upload and check Exam History for the official result.

## Optional deeper study

**Operating systems and hardware boundaries** · Use these for address translation or the boundary between an application and the operating system.

[Arch2001 — x86-64 OS Internals · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch2001_x86-64_OS_Internals%2B2024_v1/about) · [Operating Systems · Three Easy Pieces · free online book](https://pages.cs.wisc.edu/~remzi/OSTEP/)

**Kernel internals and debugging** · Choose one reference if your debugger view of an object still differs from the diagram.

[Dbg2011 — Intermediate WinDbg · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg2011_WinDbg2%2B2021_v1/about) · [Dbg3011 — Advanced WinDbg · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg3011_WinDbg3%2B2023_v1/about) · [Arch2821 — Windows Kernel Internals 2 · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch2821_Windows_Kernel_Internals_2%2B2023_v1/about) · [Windows Internals · Parts 1 and 2 · book](https://learn.microsoft.com/en-us/sysinternals/resources/windows-internals)

**Debugger help and deeper specialization** · Choose one debugger guide when its interface gets in the way. The broader internals courses are optional.

[TrainSec · Windows Internals Bundle · paid](https://trainsec.net/courses/windows-internals-bundle/) · [Dbg1011 — Introductory WinDbg · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1011_WinDbg1%2B2024_v1/about) · [Dbg2011 — Intermediate WinDbg · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg2011_WinDbg2%2B2021_v1/about) · [Dbg1102 — Introductory Ghidra · free](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1102_IntroGhidra%2B2024_v2/about) · [TrainSec · EDR Internals: Research & Development · paid](https://trainsec.net/courses/edr-internals-research-development/)

**Endpoint and memory forensics** · Use a relevant endpoint or memory reference to check a claim in your case report.

[13Cubed · free videos](https://www.youtube.com/@13Cubed) · [13Cubed · Investigating Windows Endpoints · paid](https://training.13cubed.com/investigating-windows-endpoints) · [13Cubed · Investigating Windows Memory · paid](https://training.13cubed.com/investigating-windows-memory) · [The Art of Memory Forensics · book](https://www.wiley-vch.de/en/areas-interest/computing-computer-sciences/the-art-of-memory-forensics-978-1-118-82509-9)

**Additional references** · Open a reference only when it answers a specific question.

[Windows Internals · Parts 1 and 2](https://learn.microsoft.com/en-us/sysinternals/resources/windows-internals) · [Windows 10 System Programming · Pavel Yosifovich](https://scorpiosoftware.net/books/) · [Microsoft · Autoruns](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns)

[DE&TH DIARIES](https://deathdiaries.com/blogs/road-to-htb-cdep/) · [GitHub](https://github.com/killandysec/road-to-detection-engineering)
