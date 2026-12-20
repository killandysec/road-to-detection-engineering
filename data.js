window.ROADMAP = {
  "updated": "2026-12-19",
  "version": "2.1",
  "title": "Road to HTB CDEP",
  "summary": "A 28-stage study plan for HTB Certified Detection Engineering Principal. Follow all 13 path modules in order, with three full HTB prep modules, free readings and a timed practice report.",
  "changes": [
    "Complete three full Academy modules before CDEP 05, 09 and 12. The short checks still help you review the material before each course.",
    "The three modules add 82 sections and an estimated 95 hours, or 19 five-hour study days.",
    "Your saved stages stay checked in this browser. The new stages start unchecked. The official CDEP path still has 13 modules and 250 sections."
  ],
  "officialOrder": [
    "detection-range",
    "intro-detection-engineering",
    "htb-windbg",
    "process-injection",
    "linux-injection",
    "low-level-detectability",
    "token-manipulation",
    "api-monitoring",
    "privesc-tradecraft",
    "persistence-tradecraft",
    "wmi-tradecraft",
    "credential-access-tradecraft",
    "kernel-telemetry"
  ],
  "phases": [
    {
      "id": "foundations",
      "title": "Start in the range",
      "steps": [
        {
          "id": "purple-intro",
          "title": "Intro to Academy’s Purple Modules",
          "kind": "Required before the range",
          "summary": "HTB requires this introduction before the range. It sits outside the 13 modules that count toward the certification.",
          "goal": "You can locate a Windows event, a Linux log and a network capture in the lab, then explain which tool you would use to inspect each.",
          "groups": [
            {
              "label": "Check your SOC fundamentals",
              "text": "Take one alert you have worked. Name the source, show why it matched and explain one harmless alternative. HTB assumes SOC Analyst knowledge. You can skip familiar topics, and passing CDSA is optional.",
              "links": [
                [
                  "Sigma documentation",
                  "https://sigmahq.io/docs/"
                ],
                [
                  "SOC Analyst background · HTB",
                  "https://academy.hackthebox.com/path/preview/soc-analyst"
                ]
              ],
              "id": "soc-foundations"
            },
            {
              "label": "Complete the introduction",
              "text": "Check your progress in Academy. Work through sections 1–8 for the introduction and Windows, 9–13 for Linux and 14 for file transfer. If Academy already shows completion, go to the range.",
              "links": [
                [
                  "Open the Purple introduction",
                  "https://academy.hackthebox.com/course/preview/intro-to-academys-purple-modules"
                ],
                [
                  "HTB prerequisite notice",
                  "https://academy.hackthebox.com/course/preview/detection--opsec-cyber-range"
                ]
              ]
            }
          ],
          "alternatives": []
        },
        {
          "id": "detection-range",
          "title": "Detection & OpSec Cyber Range",
          "kind": "HTB module",
          "summary": "Follow one ordinary event from a lab machine into the SIEM. Record the event time, ingestion time and an identifier you can match across sources.",
          "goal": "Show the raw event and the matching search result. Explain one way the search could miss it.",
          "groups": [
            {
              "label": "Compare the two hosts",
              "text": "Use one Windows record and one Linux record. Mark which fields came from the host and which the collector added.",
              "links": [
                [
                  "Microsoft Sysmon events",
                  "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon"
                ]
              ]
            },
            {
              "label": "After the range · Python",
              "text": "Read a CSV file in Python. Count events by host, flag a malformed row and explain how bytes become text. If you need syntax practice, HTB Python sections 3–5 cover variables, conditions, loops and functions.",
              "links": [
                [
                  "Dictionaries",
                  "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
                ],
                [
                  "Decode bytes",
                  "https://docs.python.org/3/library/stdtypes.html#bytes.decode"
                ],
                [
                  "Reading files",
                  "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
                ],
                [
                  "Exceptions",
                  "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
                ],
                [
                  "CSV reader",
                  "https://docs.python.org/3/library/csv.html#csv.DictReader"
                ],
                [
                  "Introduction to Python 3 · HTB",
                  "https://academy.hackthebox.com/course/preview/introduction-to-python-3"
                ]
              ]
            },
            {
              "label": "Practice data · events.csv",
              "text": "Save these five invented rows with their header. Count records only when the host is present. Keep the final row in a separate error count.",
              "links": [],
              "sample": "host,app,review\nFIN-7,reporter,1\nFIN-7,editor,0\nOPS-2,viewer,0\nFIN-7,reporter,1\n,reporter,1",
              "check": "FIN-7 has three rows. OPS-2 has one. One row lacks a host. Two valid rows carry the review flag. The repeated entry is a record, and the data gives us no way to tell whether it represents a second action."
            }
          ],
          "alternatives": [],
          "pathNumber": 1,
          "sections": 9,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/detection--opsec-cyber-range"
        }
      ]
    },
    {
      "id": "programming-foundations",
      "title": "Read the code",
      "steps": [
        {
          "id": "programming",
          "title": "C · Build and debug a log counter",
          "kind": "Study prep",
          "summary": "Use the 19 Learn-C exercises below. The numbers restart in the Advanced menu.",
          "goal": "Build a small program that passes a record by pointer and counts rows with a chosen flag. Predict the result, inspect the counter in a debugger, change the condition and rerun.",
          "groups": [
            {
              "label": "Learn the Basics · 01–10",
              "text": "Finish each exercise before opening the next.",
              "links": [
                [
                  "01 · Hello, World!",
                  "https://www.learn-c.org/en/Hello,_World!"
                ],
                [
                  "02 · Variables and Types",
                  "https://www.learn-c.org/en/Variables_and_Types"
                ],
                [
                  "03 · Arrays",
                  "https://www.learn-c.org/en/Arrays"
                ],
                [
                  "04 · Multidimensional Arrays",
                  "https://www.learn-c.org/en/Multidimensional_Arrays"
                ],
                [
                  "05 · Conditions",
                  "https://www.learn-c.org/en/Conditions"
                ],
                [
                  "06 · Strings",
                  "https://www.learn-c.org/en/Strings"
                ],
                [
                  "07 · For loops",
                  "https://www.learn-c.org/en/For_loops"
                ],
                [
                  "08 · While loops",
                  "https://www.learn-c.org/en/While_loops"
                ],
                [
                  "09 · Functions",
                  "https://www.learn-c.org/en/Functions"
                ],
                [
                  "10 · Static",
                  "https://www.learn-c.org/en/Static"
                ]
              ]
            },
            {
              "label": "Advanced · 01–05 and 09–12",
              "text": "Skip recursion, linked lists and binary trees for this pass.",
              "links": [
                [
                  "01 · Pointers",
                  "https://www.learn-c.org/en/Pointers"
                ],
                [
                  "02 · Structures",
                  "https://www.learn-c.org/en/Structures"
                ],
                [
                  "03 · Function arguments by reference",
                  "https://www.learn-c.org/en/Function_arguments_by_reference"
                ],
                [
                  "04 · Dynamic allocation",
                  "https://www.learn-c.org/en/Dynamic_allocation"
                ],
                [
                  "05 · Arrays and Pointers",
                  "https://www.learn-c.org/en/Arrays_and_Pointers"
                ],
                [
                  "09 · Unions",
                  "https://www.learn-c.org/en/Unions"
                ],
                [
                  "10 · Pointer Arithmetics",
                  "https://www.learn-c.org/en/Pointer_Arithmetics"
                ],
                [
                  "11 · Function Pointers",
                  "https://www.learn-c.org/en/Function_Pointers"
                ],
                [
                  "12 · Bitmasks",
                  "https://www.learn-c.org/en/Bitmasks"
                ]
              ]
            },
            {
              "label": "Build it locally",
              "text": "Use the four valid rows from stage 02 as an array of records. Count the review flags. Follow the C build example, then use Locals and the call stack in the debugger. Explain what the compiler and linker produced.",
              "links": [
                [
                  "Compile a C program",
                  "https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line"
                ],
                [
                  "Visual Studio debugger",
                  "https://learn.microsoft.com/en-us/visualstudio/debugger/getting-started-with-the-debugger-cpp"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "CS50 Week 2 · Compiling",
              "https://cs50.harvard.edu/x/notes/2/#compiling"
            ],
            [
              "CS50 Week 4 · Memory",
              "https://cs50.harvard.edu/x/notes/4/#memory"
            ]
          ]
        },
        {
          "id": "cpp",
          "title": "C++ · References, lifetime and dispatch",
          "kind": "Study prep",
          "summary": "Read the selected LearnCpp lessons in order. For each group, predict what a short example will print before you run it.",
          "goal": "Explain when an object is destroyed, whether a function receives a copy or a reference, and which method runs through a base reference.",
          "groups": [
            {
              "label": "12–13 · References and members",
              "text": "Follow one value through a reference and a pointer.",
              "links": [
                [
                  "12.2 · Value categories, lvalues and rvalues",
                  "https://www.learncpp.com/cpp-tutorial/value-categories-lvalues-and-rvalues/"
                ],
                [
                  "12.3 · Lvalue references",
                  "https://www.learncpp.com/cpp-tutorial/lvalue-references/"
                ],
                [
                  "12.4 · References to const",
                  "https://www.learncpp.com/cpp-tutorial/lvalue-references-to-const/"
                ],
                [
                  "12.5 · Passing a reference",
                  "https://www.learncpp.com/cpp-tutorial/pass-by-lvalue-reference/"
                ],
                [
                  "12.6 · Passing a const reference",
                  "https://www.learncpp.com/cpp-tutorial/pass-by-const-lvalue-reference/"
                ],
                [
                  "13.12 · Member access through pointers",
                  "https://www.learncpp.com/cpp-tutorial/member-selection-with-pointers-and-references/"
                ]
              ]
            },
            {
              "label": "14–15 · Construction and lifetime",
              "text": "Predict the order in which two objects leave nested scopes. Log construction and destruction, then run the program. Use 15.4 for an introduction or 19.3 for a closer look.",
              "links": [
                [
                  "14.2 · Classes",
                  "https://www.learncpp.com/cpp-tutorial/introduction-to-classes/"
                ],
                [
                  "14.3 · Member functions",
                  "https://www.learncpp.com/cpp-tutorial/member-functions/"
                ],
                [
                  "14.4 · Const objects and methods",
                  "https://www.learncpp.com/cpp-tutorial/const-class-objects-and-const-member-functions/"
                ],
                [
                  "14.5 · Access control",
                  "https://www.learncpp.com/cpp-tutorial/public-and-private-members-and-access-specifiers/"
                ],
                [
                  "14.9 · Constructors",
                  "https://www.learncpp.com/cpp-tutorial/introduction-to-constructors/"
                ],
                [
                  "14.10 · Member initialization lists",
                  "https://www.learncpp.com/cpp-tutorial/constructor-member-initializer-lists/"
                ],
                [
                  "15.1 · The hidden `this` pointer",
                  "https://www.learncpp.com/cpp-tutorial/the-hidden-this-pointer-and-member-function-chaining/"
                ],
                [
                  "15.4 · Destructors (if needed)",
                  "https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/"
                ],
                [
                  "19.3 · Destructors (reference)",
                  "https://www.learncpp.com/cpp-tutorial/destructors/"
                ]
              ]
            },
            {
              "label": "24–25 · Inheritance and dispatch",
              "text": "Compare calls with and without a virtual method.",
              "links": [
                [
                  "24.1 · Inheritance concepts",
                  "https://www.learncpp.com/cpp-tutorial/introduction-to-inheritance/"
                ],
                [
                  "24.2 · Base and derived classes",
                  "https://www.learncpp.com/cpp-tutorial/basic-inheritance-in-c/"
                ],
                [
                  "25.1 · Base pointers and references",
                  "https://www.learncpp.com/cpp-tutorial/pointers-and-references-to-the-base-class-of-derived-objects/"
                ],
                [
                  "25.2 · Virtual functions and polymorphism",
                  "https://www.learncpp.com/cpp-tutorial/virtual-functions/"
                ],
                [
                  "25.3 · Recognize override and final",
                  "https://www.learncpp.com/cpp-tutorial/the-override-and-final-specifiers-and-covariant-return-types/"
                ],
                [
                  "25.5 · Early and late binding",
                  "https://www.learncpp.com/cpp-tutorial/early-binding-and-late-binding/"
                ],
                [
                  "25.6 · Virtual tables",
                  "https://www.learncpp.com/cpp-tutorial/the-virtual-table/"
                ]
              ]
            }
          ],
          "alternatives": []
        },
        {
          "id": "htb-assembly",
          "title": "x86-64 assembly and calling conventions",
          "kind": "Study prep",
          "summary": "First check that you can navigate a Linux shell, read permissions and run a program you wrote. Choose one assembly course.",
          "goal": "Match the inputs, branch, return value and stack frame of your C function to its compiled representation on Windows and Linux.",
          "groups": [
            {
              "label": "Check the shell",
              "text": "If you need a refresher, cover files, processes, permissions and basic connectivity before assembly.",
              "links": [
                [
                  "Linux Fundamentals · HTB",
                  "https://academy.hackthebox.com/course/preview/linux-fundamentals"
                ],
                [
                  "Networking · HTB",
                  "https://academy.hackthebox.com/course/preview/introduction-to-networking"
                ]
              ],
              "id": "linux-foundations"
            },
            {
              "label": "Choose one route",
              "text": "HTB recommends its Assembly module. Focus on architecture and data (1–5), the debugger (6–9), control flow (10–15) and calls (16–20). Finish through section 24 if taking the module. OST2 Arch1001 is a free alternative for these fundamentals.",
              "links": [
                [
                  "Intro to Assembly Language · HTB",
                  "https://academy.hackthebox.com/course/preview/intro-to-assembly-language"
                ],
                [
                  "OST2 Arch1001 · free",
                  "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch1001_x86-64_Asm%2B2021_v1/about"
                ]
              ]
            },
            {
              "label": "Compare calling conventions",
              "text": "Use the Microsoft parameter passing and return value sections to check how the Windows example differs from the Linux example.",
              "links": [
                [
                  "Microsoft · x64 calling convention",
                  "https://learn.microsoft.com/en-us/cpp/build/x64-calling-convention?view=msvc-170"
                ]
              ]
            }
          ],
          "alternatives": []
        },
        {
          "id": "windows-internals",
          "title": "Windows foundations and WinDbg",
          "kind": "Study prep",
          "summary": "Follow the free readings in order, or use the corresponding Windows Internals Day 1 chapters.",
          "goal": "Pick a familiar application and identify a process, one of its threads, a handle and a loaded module. Explain what is visible in user mode.",
          "groups": [
            {
              "label": "Core Concepts",
              "text": "Start with process identity, thread state and virtual memory.",
              "links": [
                [
                  "Processes and Threads",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads"
                ],
                [
                  "Virtual Address Space",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space"
                ]
              ]
            },
            {
              "label": "System Architecture",
              "text": "Read the two user-mode paragraphs in Libraries and Headers. Sketch where a Windows API request crosses into the OS.",
              "links": [
                [
                  "User Mode and Kernel Mode",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode"
                ],
                [
                  "Libraries and Headers",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/libraries-and-headers"
                ]
              ]
            },
            {
              "label": "Using WinDbg · Miscellaneous Topics",
              "text": "Use the Notepad example. Identify the process, its session and what a handle refers to.",
              "links": [
                [
                  "first WinDbg example with Notepad",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windbg#open-notepad-and-attach-windbg"
                ],
                [
                  "Handles and Objects",
                  "https://learn.microsoft.com/en-us/windows/win32/sysinfo/handles-and-objects"
                ],
                [
                  "session IDs",
                  "https://learn.microsoft.com/en-us/windows/win32/termserv/terminal-services-sessions"
                ]
              ]
            },
            {
              "label": "Windows command line",
              "text": "List your project directory, read the CSV in PowerShell and make a Windows build of your counter. Keep that file for stage 07.",
              "links": [
                [
                  "Windows commands",
                  "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands"
                ],
                [
                  "Compile a C program",
                  "https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Windows Internals Day 1",
              "https://trainsec.net/courses/windows-internals-day-1/"
            ]
          ]
        }
      ]
    },
    {
      "id": "detection-core",
      "title": "Detection and analysis",
      "steps": [
        {
          "id": "intro-detection-engineering",
          "title": "Introduction to Detection Engineering",
          "kind": "HTB module",
          "summary": "Build a detection from a behavior and state exactly which fields it needs. Pause before section 9 for the first decompiler example.",
          "goal": "Save a rule with a positive example, a harmless lookalike and a record missing a field. Explain all three outcomes and one remaining blind spot.",
          "groups": [
            {
              "label": "Sections 1–8",
              "text": "Choose a behavior from the range. Write a detection hypothesis and identify where the necessary event is produced.",
              "links": [
                [
                  "Sigma rule documentation",
                  "https://sigmahq.io/docs/"
                ]
              ]
            },
            {
              "label": "Before section 9 · PE and disassembly",
              "text": "Open your own compiled counter in Ghidra or IDA Free. Locate a section, an imported function and a reference to a string. Follow one decision back to your source. For Ghidra, read Import Program, CodeBrowser Layout and Basic CodeBrowser Navigation.",
              "links": [
                [
                  "Microsoft · PE format",
                  "https://learn.microsoft.com/en-us/windows/win32/debug/pe-format"
                ],
                [
                  "Ghidra beginner guide",
                  "https://ghidra.re/ghidra_docs/GhidraClass/Beginner/Introduction_to_Ghidra_Student_Guide.html"
                ],
                [
                  "OST2 Dbg1101 · IDA",
                  "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1101_IntroIDA%2B2024_v1/about"
                ]
              ],
              "id": "ost2-dbg1101"
            },
            {
              "label": "Sections 9–27",
              "text": "Compare static observations with runtime evidence. A function listed in a file does not prove it ran. Record what confirmed or contradicted your hypothesis.",
              "links": []
            },
            {
              "label": "Before section 28 · First COM check",
              "text": "Sketch a client, an object and an interface. Identify the caller and what would show the result of its request.",
              "links": [
                [
                  "COM objects and interfaces",
                  "https://learn.microsoft.com/en-us/windows/win32/com/com-objects-and-interfaces"
                ]
              ]
            },
            {
              "label": "Sections 28–29",
              "text": "Finish the lessons and assessments. Tune your rule once and rerun all three tests. For a small example, compare the flagged reporter record from stage 02 with the editor record and the row missing its host.",
              "links": []
            }
          ],
          "alternatives": [],
          "pathNumber": 2,
          "sections": 29,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/introduction-to-detection-engineering"
        },
        {
          "id": "htb-windbg",
          "title": "Introduction to Dynamic Analysis with WinDbg",
          "kind": "HTB module",
          "summary": "Use the Academy WinDbg exercises to connect a function call with its arguments, stack and result.",
          "goal": "Explain an unfamiliar debugger stop without the walkthrough. Identify the thread, caller, arguments and result you can actually support.",
          "groups": [
            {
              "label": "Before section 8",
              "text": "The lesson uses IDA. If you chose Ghidra earlier, practice finding a function, an import and a cross-reference in IDA Free with your own program.",
              "links": [
                [
                  "IDA · Subviews essentials",
                  "https://docs.hex-rays.com/user-guide/user-interface/menu-bar/view/open-subviews"
                ],
                [
                  "Introductory IDA",
                  "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1101_IntroIDA%2B2024_v1/about"
                ],
                [
                  "Microsoft · Get started with Windows debugging",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windows-debugging"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 3,
          "sections": 15,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/introduction-to-dynamic-analysis-with-windbg"
        },
        {
          "id": "windows-system-programming",
          "title": "Windows processes, memory and APIs",
          "kind": "Study prep",
          "summary": "Work through Day 2 and the selected Day 4 topics. Then test what you learned in a small Windows program.",
          "goal": "Explain which operation succeeded, which failed, which resource your code owns and when that resource is released.",
          "groups": [
            {
              "label": "Day 2 · Process Fundamentals",
              "text": "Distinguish debugger records for a process and a thread.",
              "links": [
                [
                  "Thread and Process Data",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/threads-and-processes#thread-and-process-data"
                ]
              ]
            },
            {
              "label": "Process Creation and Termination",
              "text": "Follow startup attributes, DLL linking and exit.",
              "links": [
                [
                  "process creation",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/creating-processes"
                ],
                [
                  "process startup attributes",
                  "https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-startupinfoexw"
                ],
                [
                  "Types of Dynamic Linking",
                  "https://learn.microsoft.com/en-us/windows/win32/dlls/about-dynamic-link-libraries#types-of-dynamic-linking"
                ],
                [
                  "How Processes Are Terminated",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/terminating-a-process#how-processes-are-terminated"
                ]
              ]
            },
            {
              "label": "Threads Fundamentals · Thread Scheduling",
              "text": "Compare ready, running and waiting. Identify which thread owns a stack.",
              "links": [
                [
                  "Thread Stack Size",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/thread-stack-size"
                ],
                [
                  "Scheduling",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/scheduling"
                ],
                [
                  "Context Switches",
                  "https://learn.microsoft.com/en-us/windows/win32/procthread/context-switches"
                ]
              ]
            },
            {
              "label": "Day 4 · Memory Fundamentals",
              "text": "Compare free, reserved and committed pages.",
              "links": [
                [
                  "Page State table",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/page-state"
                ]
              ]
            },
            {
              "label": "Sharing and Protection",
              "text": "Explain how a write can change what two processes share.",
              "links": [
                [
                  "Memory Protection",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection"
                ],
                [
                  "Copy-on-Write Protection",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection#copy-on-write-protection"
                ],
                [
                  "Loading Applications and DLLs",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/memory-protection#loading-applications-and-dlls"
                ]
              ]
            },
            {
              "label": "Virtual Address Translation · Memory Mapped Files",
              "text": "Use the address diagrams and the first paragraphs on page faults. Distinguish a file offset from a mapped address.",
              "links": [
                [
                  "Virtual Address Spaces",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/virtual-address-spaces"
                ],
                [
                  "Working Set",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/working-set"
                ],
                [
                  "File Mapping",
                  "https://learn.microsoft.com/en-us/windows/win32/memory/file-mapping"
                ]
              ]
            },
            {
              "label": "Win32 practice",
              "text": "Use your program to display its own process ID and read the CSV from stage 02. Compare a valid filename with a missing one. Check return values and close the file handle you own.",
              "links": [
                [
                  "Current process ID",
                  "https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-getcurrentprocessid"
                ],
                [
                  "Last-error code",
                  "https://learn.microsoft.com/en-us/windows/win32/debug/last-error-code"
                ],
                [
                  "CloseHandle",
                  "https://learn.microsoft.com/en-us/windows/win32/api/handleapi/nf-handleapi-closehandle"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Windows Internals Day 2",
              "https://trainsec.net/courses/windows-internals-day-2/"
            ],
            [
              "TrainSec · Windows Internals Day 4",
              "https://trainsec.net/courses/windows-internals-day-4/"
            ],
            [
              "TrainSec · Windows System Programming",
              "https://trainsec.net/courses/windows-system-programming-bundle/"
            ]
          ]
        },
        {
          "id": "process-injection",
          "title": "Process Injection Attacks and Detection",
          "kind": "HTB module",
          "summary": "Use the Windows lab evidence to separate a capability in a file from an action performed by a running process.",
          "goal": "Produce a timeline with the process identity, one corroborating record and one conclusion the records cannot establish.",
          "groups": [
            {
              "label": "Evidence check",
              "text": "For one detection, explain which memory or process observation matters and which benign activity could resemble it.",
              "links": []
            }
          ],
          "alternatives": [],
          "pathNumber": 4,
          "sections": 31,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/process-injection-attacks-and-detection"
        }
      ]
    },
    {
      "id": "linux-detection",
      "title": "Linux and visibility",
      "steps": [
        {
          "id": "linux-internals",
          "title": "Linux processes, GDB and memory",
          "kind": "Study prep",
          "summary": "Use the free reading groups below in order, or the corresponding TrainSec Linux modules. Read the named sections and the opening description of each manual page.",
          "goal": "On a sample crash report, identify the current frame and its caller. Explain why a memory fault alone cannot tell you what caused it.",
          "groups": [
            {
              "label": "2 · The Syscall Interface and ELF",
              "text": "Distinguish a system call, an executable header and a dynamic linker.",
              "links": [
                [
                  "syscalls(2)",
                  "https://man7.org/linux/man-pages/man2/syscalls.2.html#DESCRIPTION"
                ],
                [
                  "elf(5)",
                  "https://man7.org/linux/man-pages/man5/elf.5.html#DESCRIPTION"
                ],
                [
                  "ld.so(8)",
                  "https://man7.org/linux/man-pages/man8/ld.so.8.html#DESCRIPTION"
                ]
              ]
            },
            {
              "label": "3 · Processes",
              "text": "Follow process creation, execution and waiting. Find the process record in the sample.",
              "links": [
                [
                  "OSTEP §§5.1–5.4",
                  "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
                ],
                [
                  "§1.1 of the /proc guide",
                  "https://docs.kernel.org/filesystems/proc.html#process-specific-subdirectories"
                ]
              ]
            },
            {
              "label": "4 · File Descriptors and I/O",
              "text": "Distinguish an open file from a mapped region. Check what is buffered.",
              "links": [
                [
                  "file descriptors",
                  "https://man7.org/linux/man-pages/man5/proc_pid_fd.5.html#DESCRIPTION"
                ],
                [
                  "memory maps",
                  "https://man7.org/linux/man-pages/man5/proc_pid_maps.5.html#DESCRIPTION"
                ],
                [
                  "buffered I/O",
                  "https://man7.org/linux/man-pages/man3/stdio.3.html#DESCRIPTION"
                ],
                [
                  "pipes",
                  "https://man7.org/linux/man-pages/man7/pipe.7.html#DESCRIPTION"
                ]
              ]
            },
            {
              "label": "6 · GDB for Windows Debugger Users",
              "text": "Read the sample session and the opening of §4.10. Compare the selected thread and stack with WinDbg.",
              "links": [
                [
                  "GDB §1 · A Sample Session",
                  "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html"
                ],
                [
                  "§4.10 · Multiple Threads",
                  "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Threads.html"
                ]
              ],
              "id": "ost2-dbg1012"
            },
            {
              "label": "8 · Threads and Synchronization",
              "text": "Explain what threads share and what a lock protects.",
              "links": [
                [
                  "pthreads(7)",
                  "https://man7.org/linux/man-pages/man7/pthreads.7.html#DESCRIPTION"
                ],
                [
                  "OSTEP §§27.3–27.4 · Locks and Condition Variables",
                  "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-api.pdf"
                ]
              ]
            },
            {
              "label": "9 · Memory Management",
              "text": "Follow a file mapping and explain why a page might be absent from physical memory.",
              "links": [
                [
                  "Virtual Memory Primer",
                  "https://docs.kernel.org/admin-guide/mm/concepts.html#virtual-memory-primer"
                ],
                [
                  "mmap(2)",
                  "https://man7.org/linux/man-pages/man2/mmap.2.html#DESCRIPTION"
                ],
                [
                  "Anonymous Memory",
                  "https://docs.kernel.org/admin-guide/mm/concepts.html#anonymous-memory"
                ],
                [
                  "Reclaim",
                  "https://docs.kernel.org/admin-guide/mm/concepts.html#reclaim"
                ],
                [
                  "OOM Killer",
                  "https://docs.kernel.org/admin-guide/mm/concepts.html#oom-killer"
                ]
              ]
            },
            {
              "label": "Quick check before stage 12",
              "text": "Check that you can distinguish local data, a call frame and a memory error in a report from your own program. Separate the observed failure from the suspected cause.",
              "links": [
                [
                  "GDB §8.2 · Backtraces",
                  "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html"
                ],
                [
                  "AddressSanitizer · Reading reports",
                  "https://clang.llvm.org/docs/AddressSanitizer.html"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Linux Internals for Windows Professionals",
              "https://trainsec.net/courses/linux-internals-for-windows-professionals/"
            ],
            [
              "The Linux Programming Interface · book",
              "https://man7.org/tlpi/"
            ]
          ]
        },
        {
          "id": "linux-buffer-overflows",
          "title": "Stack-Based Buffer Overflows on Linux x86",
          "kind": "Full HTB prep · 13 sections · 7 hours",
          "prepFor": 5,
          "prepHours": 7,
          "sections": 13,
          "summary": "Finish all 13 sections, exercises and assessments in Academy before CDEP 05 · Linux Process Injections & Detections.",
          "groups": [
            {
              "label": "Why this comes next",
              "text": "HTB recommends this module as background for CDEP 05. This plan includes the full course. Academy estimates 7 hours.",
              "links": [
                [
                  "HTB · CDEP 05 prerequisites",
                  "https://academy.hackthebox.com/course/preview/linux-process-injections--detections"
                ]
              ]
            }
          ],
          "goal": "Academy shows 100% completion for Stack-Based Buffer Overflows on Linux x86.",
          "alternatives": []
        },
        {
          "id": "linux-injection",
          "title": "Linux Process Injections & Detections",
          "kind": "HTB module",
          "summary": "Read the Linux evidence in the context of a specific process and point in time. Compare the executable on disk with its memory map.",
          "goal": "Explain why a mapped region deserves attention, show a corroborating observation and identify a plausible benign explanation.",
          "groups": [
            {
              "label": "Check your evidence",
              "text": "Track process identity across the case. Distinguish a missing field from a field with a recorded negative value.",
              "links": []
            }
          ],
          "alternatives": [],
          "pathNumber": 5,
          "sections": 20,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/linux-process-injections--detections"
        },
        {
          "id": "low-level-detectability",
          "title": "Windows Low Level Detectability",
          "kind": "HTB module",
          "summary": "Return to Windows and trace one application action through the API, the sensor and the resulting event.",
          "goal": "Show where context was lost and what a second source could establish. Explain the difference between a failed operation and missing telemetry.",
          "groups": [],
          "alternatives": [],
          "pathNumber": 6,
          "sections": 17,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/windows-low-level-detectability"
        }
      ]
    },
    {
      "id": "windows-detection",
      "title": "Identity and APIs",
      "steps": [
        {
          "id": "windows-security",
          "title": "Windows security and access decisions",
          "kind": "Study prep",
          "summary": "Use the security chapters of Windows Internals Day 5 now. Leave the I/O chapters until stage 25.",
          "goal": "Given a sample access decision, identify the caller, target, requested right and outcome. Explain how an integrity policy can affect it.",
          "groups": [
            {
              "label": "Security in Detail",
              "text": "Read through Local Security Authority, then the UAC sign-in process. Separate authentication from authorization.",
              "links": [
                [
                  "Windows Authentication Architecture",
                  "https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture"
                ],
                [
                  "UAC · Sign-in process",
                  "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works#sign-in-process"
                ],
                [
                  "Access Control Model",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-model"
                ]
              ]
            },
            {
              "label": "Securing Objects",
              "text": "Identify the security identifier, token and privilege. Compare the security descriptor with the result of the access check.",
              "links": [
                [
                  "SIDs",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/security-identifiers"
                ],
                [
                  "token contents",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens#access-token-contents"
                ],
                [
                  "privileges",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/privileges"
                ],
                [
                  "security descriptors",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/security-descriptors"
                ],
                [
                  "How AccessCheck Works",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object"
                ]
              ]
            },
            {
              "label": "Other Security Features",
              "text": "Stop after the integrity labels section.",
              "links": [
                [
                  "Mandatory Integrity Control",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control"
                ],
                [
                  "Integrity Labels",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control#integrity-labels"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Windows Internals Day 5",
              "https://trainsec.net/courses/windows-internals-day-5/"
            ]
          ]
        },
        {
          "id": "token-manipulation",
          "title": "Detecting Access Token Manipulation Attacks",
          "kind": "HTB module",
          "summary": "Compare identity evidence before and after one operation. Decide which identity the system actually evaluated.",
          "goal": "Show which account owned the process, which identity acted and which record supports your conclusion.",
          "groups": [
            {
              "label": "When the identity is unclear",
              "text": "Compare a primary token with a thread impersonation token. Record what you observed and what remains unknown.",
              "links": [
                [
                  "Microsoft · Access tokens",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 7,
          "sections": 17,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/detecting-access-token-manipulation-attacks"
        },
        {
          "id": "api-monitoring",
          "title": "Windows API Monitoring and Hooking",
          "kind": "HTB module",
          "summary": "Compare what an API monitor records with what the operating system reports. Identify the request, return value and outcome separately.",
          "goal": "Show two requests that look similar at entry but have different outcomes. Explain how that affects your detection.",
          "groups": [
            {
              "label": "Before module 09 · COM",
              "text": "Sketch a client, a component and an interface. Distinguish a class identifier from an interface identifier, then explain what activation means. Identify the caller separately from the component.",
              "links": [
                [
                  "COM clients and servers",
                  "https://learn.microsoft.com/en-us/windows/win32/com/com-clients-and-servers"
                ],
                [
                  "COM objects and interfaces",
                  "https://learn.microsoft.com/en-us/windows/win32/com/com-objects-and-interfaces"
                ]
              ],
              "id": "com-wmi"
            },
            {
              "label": "Quick check before stage 18",
              "text": "Given an access record, distinguish group membership, an enabled privilege and a permission on the target. State which evidence supports a change of authority.",
              "links": [
                [
                  "Privileges",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/privileges"
                ],
                [
                  "Access checks",
                  "https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 8,
          "sections": 12,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/windows-api-monitoring-and-hooking"
        }
      ]
    },
    {
      "id": "windows-tradecraft",
      "title": "Windows investigations",
      "steps": [
        {
          "id": "windows-privesc-foundation",
          "title": "Windows Privilege Escalation",
          "kind": "Full HTB prep · 33 sections · 32 hours",
          "prepFor": 9,
          "prepHours": 32,
          "sections": 33,
          "summary": "Finish all 33 sections, exercises and assessments in Academy before CDEP 09 · Privilege Escalation Tradecraft Analysis.",
          "groups": [
            {
              "label": "Why this comes next",
              "text": "HTB recommends this module as background for CDEP 09. This plan includes the full course. Academy estimates 32 hours (4 days × 8 hours).",
              "links": [
                [
                  "HTB · CDEP 09 prerequisites",
                  "https://academy.hackthebox.com/course/preview/privilege-escalation-tradecraft-analysis"
                ]
              ]
            }
          ],
          "goal": "Academy shows 100% completion for Windows Privilege Escalation.",
          "alternatives": []
        },
        {
          "id": "privesc-tradecraft",
          "title": "Privilege Escalation Tradecraft Analysis",
          "kind": "HTB module",
          "summary": "Compare the security context at the beginning and end of a Windows investigation. Reconcile token evidence with the observed result.",
          "goal": "Write a finding that distinguishes a request for more access from a confirmed change. Name the record that supports it.",
          "groups": [],
          "alternatives": [],
          "pathNumber": 9,
          "sections": 24,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/privilege-escalation-tradecraft-analysis"
        },
        {
          "id": "persistence-tradecraft",
          "title": "Persistence Tradecraft Analysis",
          "kind": "HTB module",
          "summary": "Build a timeline that separates a change in configuration, the next launch and the observed outcome. Include a legitimate maintenance case.",
          "goal": "Demonstrate how you would distinguish a configured item from one that actually ran.",
          "groups": [
            {
              "label": "Before module 11 · PowerShell and WMI",
              "text": "Select two properties from an object before formatting it. In a WMI audit example, identify the namespace, provider and client. Correlate operation IDs, then decide whether a completion event exists.",
              "links": [
                [
                  "PowerShell objects",
                  "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/03-discovering-objects"
                ],
                [
                  "WMI architecture",
                  "https://learn.microsoft.com/en-us/windows/win32/wmisdk/wmi-architecture"
                ],
                [
                  "Tracing WMI activity",
                  "https://learn.microsoft.com/en-us/windows/win32/wmisdk/tracing-wmi-activity"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 10,
          "sections": 18,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/persistence-tradecraft-analysis"
        },
        {
          "id": "wmi-tradecraft",
          "title": "WMI Tradecraft Analysis",
          "kind": "HTB module",
          "summary": "Trace a management request from the client to the provider. Compare normal administration with the activity under review.",
          "goal": "Explain the purpose of a WMI event subscription, identify the records supporting attribution and document one uncertainty.",
          "groups": [
            {
              "label": "Quick check before stage 22",
              "text": "Draw the account domain, resource domain and direction of trust. Explain what a successful sign-in proves and which separate record would show access to a resource.",
              "links": [
                [
                  "AD logical model",
                  "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model"
                ],
                [
                  "Authentication and domain trusts",
                  "https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-concepts"
                ],
                [
                  "Permissions and inheritance",
                  "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 11,
          "sections": 12,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/wmi-tradecraft-analysis"
        },
        {
          "id": "active-directory-foundation",
          "title": "Active Directory Enumeration & Attacks",
          "kind": "Full HTB prep · 36 sections · 56 hours",
          "prepFor": 12,
          "prepHours": 56,
          "sections": 36,
          "summary": "Finish all 36 sections, exercises and assessments in Academy before CDEP 12 · Credential Access Tradecraft Analysis.",
          "groups": [
            {
              "label": "Why this comes next",
              "text": "HTB recommends this module as background for CDEP 12. This plan includes the full course. Academy estimates 56 hours (7 days × 8 hours).",
              "links": [
                [
                  "HTB · CDEP 12 prerequisites",
                  "https://academy.hackthebox.com/course/preview/credential-access-tradecraft-analysis"
                ]
              ]
            }
          ],
          "goal": "Academy shows 100% completion for Active Directory Enumeration & Attacks.",
          "alternatives": []
        },
        {
          "id": "credential-access-tradecraft",
          "title": "Credential Access Tradecraft Analysis",
          "kind": "HTB module",
          "summary": "Correlate domain and endpoint records. Separate validation, creation of a session and access to a resource.",
          "goal": "Write the strongest conclusion supported by the evidence, then identify which additional event would change your assessment.",
          "groups": [
            {
              "label": "Check the timeline",
              "text": "Normalize timestamps and account identifiers before correlating events. Include one explanation for an expected record being absent.",
              "links": []
            }
          ],
          "alternatives": [],
          "pathNumber": 12,
          "sections": 21,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/credential-access-tradecraft-analysis"
        }
      ]
    },
    {
      "id": "windows-kernel",
      "title": "Kernel telemetry",
      "steps": [
        {
          "id": "kernel-mechanisms",
          "title": "Windows kernel mechanisms",
          "kind": "Study prep",
          "summary": "Use the selected Day 3 chapters to connect a kernel observation to a searchable event.",
          "goal": "Draw the path from provider to consumer. Give one collection failure and one query mistake that could hide a real event.",
          "groups": [
            {
              "label": "Interrupts · Exceptions",
              "text": "Distinguish interrupt delivery, interrupt request levels, deferred work and exception handling.",
              "links": [
                [
                  "Interrupt Service Routines",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-interrupt-service-routines"
                ],
                [
                  "Managing Hardware Priorities",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/managing-hardware-priorities"
                ],
                [
                  "Introduction to DPCs",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/introduction-to-dpcs"
                ],
                [
                  "Structured Exception Handling",
                  "https://learn.microsoft.com/en-us/windows/win32/debug/structured-exception-handling"
                ]
              ]
            },
            {
              "label": "Object Management · Synchronization",
              "text": "Compare an object with a handle. Read the event, mutex and semaphore rows in the synchronization table.",
              "links": [
                [
                  "Object Manager",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/windows-kernel-mode-object-manager"
                ],
                [
                  "About Synchronization",
                  "https://learn.microsoft.com/en-us/windows/win32/sync/about-synchronization"
                ],
                [
                  "Synchronization Objects",
                  "https://learn.microsoft.com/en-us/windows/win32/sync/synchronization-objects"
                ]
              ]
            },
            {
              "label": "More Mechanisms · ETW",
              "text": "Read the controller, provider, consumer and missing events sections.",
              "links": [
                [
                  "About Event Tracing",
                  "https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing"
                ],
                [
                  "Controllers",
                  "https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#controllers"
                ],
                [
                  "Providers",
                  "https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#providers"
                ],
                [
                  "Consumers",
                  "https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#consumers"
                ],
                [
                  "Missing Events",
                  "https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing#missing-events"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Windows Internals Day 3",
              "https://trainsec.net/courses/windows-internals-day-3/"
            ]
          ]
        },
        {
          "id": "windows-io",
          "title": "Windows I/O and drivers",
          "kind": "Study prep",
          "summary": "Return to the remaining Day 5 chapters. Follow a normal file read from request to completion.",
          "goal": "Draw the request through the device stack. Point to the evidence that would prove completion, especially for asynchronous I/O.",
          "groups": [
            {
              "label": "I/O System Basics",
              "text": "Identify the I/O manager and driver roles.",
              "links": [
                [
                  "Overview of the Windows I/O Model",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/overview-of-the-windows-i-o-model"
                ],
                [
                  "What is a Driver?",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-"
                ]
              ]
            },
            {
              "label": "I/O Request Packets",
              "text": "Follow the IRP diagram, then read how the packet carries the request.",
              "links": [
                [
                  "I/O Request Packets",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets"
                ],
                [
                  "Passing an IRP Down the Device Stack",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets#passing-an-irp-down-the-device-stack"
                ],
                [
                  "IRPs Are Self-Contained",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/i-o-request-packets#irps-are-self-contained"
                ]
              ]
            },
            {
              "label": "Devices and Drivers",
              "text": "Compare file, device and driver objects. Explain why an initial response may precede completion.",
              "links": [
                [
                  "Supporting Asynchronous I/O",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/supporting-asynchronous-i-o"
                ],
                [
                  "Object-Based",
                  "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/object-based"
                ]
              ]
            }
          ],
          "alternatives": [
            [
              "TrainSec · Windows Internals Day 5",
              "https://trainsec.net/courses/windows-internals-day-5/"
            ]
          ]
        },
        {
          "id": "kernel-telemetry",
          "title": "Windows Kernel Telemetry & Detection Techniques",
          "kind": "HTB module",
          "summary": "Reconcile two observations of the same event. Check the event version, provider, collection settings, decoding and query assumptions.",
          "goal": "Explain one visibility limit and demonstrate how you validated it. Save a finding another analyst can reproduce.",
          "groups": [
            {
              "label": "Before leaving Academy",
              "text": "Check the path dashboard for all 13 modules and their required exercises and assessments.",
              "links": [
                [
                  "Official Detection Engineer path",
                  "https://academy.hackthebox.com/path/preview/detection-engineer"
                ]
              ]
            }
          ],
          "alternatives": [],
          "pathNumber": 13,
          "sections": 25,
          "moduleUrl": "https://academy.hackthebox.com/course/preview/windows-kernel-telemetry--detection-techniques"
        }
      ]
    },
    {
      "id": "certification",
      "title": "Rehearsal and exam",
      "steps": [
        {
          "id": "mock-report",
          "title": "Investigate an unfamiliar case",
          "kind": "Practice",
          "summary": "Choose one authorized practice case you have never seen. This two-session rehearsal is a study exercise. HTB’s actual exam uses a different clock.",
          "goal": "Another analyst can reproduce the findings and distinguish direct evidence from inference. If they cannot, revise your weakest finding and repeat the check.",
          "groups": [
            {
              "label": "Session 1 · Five hours",
              "text": "Write down the scope and questions before reviewing the evidence. Build a timeline, map behaviors to ATT&CK and record your sources. Begin the report as you investigate.",
              "links": [
                [
                  "HTB Sherlocks overview",
                  "https://help.hackthebox.com/en/articles/8570249-how-to-play-sherlocks"
                ],
                [
                  "MITRE ATT&CK",
                  "https://attack.mitre.org/matrices/enterprise/"
                ]
              ]
            },
            {
              "label": "Session 2 · Five hours",
              "text": "Test one detection with a match, a benign lookalike and a missing field. Record expected and actual outcomes. Tune once, rerun and document the remaining limits. Save your report before the timer runs out and before reading a solution.",
              "links": []
            },
            {
              "label": "Readiness check",
              "text": "For each finding include scope, event time, evidence, reasoning, detection opportunity and recommended action. Check the current HTB instructions, voucher expiry and exam dates.",
              "links": [
                [
                  "HTB assessment criteria",
                  "https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal"
                ]
              ]
            }
          ],
          "alternatives": []
        },
        {
          "id": "official-path",
          "title": "CDEP exam and professional report",
          "kind": "Certification",
          "summary": "HTB requires 100% completion of the Detection Engineer path and a valid exam voucher. Check Academy for the current terms before entering.",
          "goal": "Save confirmation of the upload and check Exam History for the official result.",
          "groups": [
            {
              "label": "Enter the exam",
              "text": "Read the letter of engagement, record the exact deadline and use the provided template. Document evidence and detection opportunities from the start.",
              "links": []
            },
            {
              "label": "One ten-day window",
              "text": "The practical work and report upload share the same ten days from exam entry. Passing requires enough points and a professional report. Missing the report deadline forfeits the retake.",
              "links": []
            },
            {
              "label": "Results and retake",
              "text": "HTB allows up to 20 business days for grading. If eligible, start the retake within 14 days of receiving feedback. The retake has its own ten-day window.",
              "links": [
                [
                  "Official CDEP exam rules",
                  "https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal"
                ],
                [
                  "HTB · Academy certifications",
                  "https://help.hackthebox.com/en/articles/12741732-academy-certifications"
                ]
              ]
            }
          ],
          "alternatives": []
        }
      ]
    }
  ],
  "references": [
    [
      "Official path",
      "https://academy.hackthebox.com/path/preview/detection-engineer"
    ],
    [
      "Exam rules",
      "https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal"
    ],
    [
      "HTB study estimates",
      "https://help.hackthebox.com/en/articles/12741910-academy-modules-paths"
    ]
  ],
  "pacing": [
    "Allow 1,295–1,595 hours through the mock report. That works out to 259–319 five-hour study days. At five hours every day, the midpoint is 289 days, or about nine and a half months.",
    "HTB estimates 600 hours for the official path. My original 1,200–1,500 hours already included that path, foundations, practice, review and the mock report. The three full modules add 7, 32 and 56 hours. Academy counts each estimated day as eight hours.",
    "For a January 4, 2027 start, daily study puts the mock report between September 19 and November 18. Studying Monday through Saturday moves that window to November 1, 2027 through January 10, 2028. Reserve separate time for the exam, grading and any retake.",
    "Spend two hours learning, two practicing the same material and one checking your work. Recalculate after stages 06, 08, 12, 18, 21 and 22 using your actual hours."
  ],
  "extra": [
    {
      "label": "Operating systems and hardware boundaries",
      "text": "Use these for address translation or the boundary between an application and the operating system.",
      "links": [
        [
          "Arch2001 — x86-64 OS Internals · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch2001_x86-64_OS_Internals%2B2024_v1/about"
        ],
        [
          "Operating Systems · Three Easy Pieces · free online book",
          "https://pages.cs.wisc.edu/~remzi/OSTEP/"
        ]
      ],
      "id": "ost2-arch2001"
    },
    {
      "label": "Kernel internals and debugging",
      "text": "Choose one reference if your debugger view of an object still differs from the diagram.",
      "links": [
        [
          "Dbg2011 — Intermediate WinDbg · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg2011_WinDbg2%2B2021_v1/about"
        ],
        [
          "Dbg3011 — Advanced WinDbg · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg3011_WinDbg3%2B2023_v1/about"
        ],
        [
          "Arch2821 — Windows Kernel Internals 2 · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BArch2821_Windows_Kernel_Internals_2%2B2023_v1/about"
        ],
        [
          "Windows Internals · Parts 1 and 2 · book",
          "https://learn.microsoft.com/en-us/sysinternals/resources/windows-internals"
        ]
      ],
      "id": "ost2-arch2821"
    },
    {
      "label": "Debugger help and deeper specialization",
      "text": "Choose one debugger guide when its interface gets in the way. The broader internals courses are optional.",
      "links": [
        [
          "TrainSec · Windows Internals Bundle · paid",
          "https://trainsec.net/courses/windows-internals-bundle/"
        ],
        [
          "Dbg1011 — Introductory WinDbg · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1011_WinDbg1%2B2024_v1/about"
        ],
        [
          "Dbg2011 — Intermediate WinDbg · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg2011_WinDbg2%2B2021_v1/about"
        ],
        [
          "Dbg1102 — Introductory Ghidra · free",
          "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2%2BDbg1102_IntroGhidra%2B2024_v2/about"
        ],
        [
          "TrainSec · EDR Internals: Research & Development · paid",
          "https://trainsec.net/courses/edr-internals-research-development/"
        ]
      ],
      "id": "extra-tools"
    },
    {
      "label": "Endpoint and memory forensics",
      "text": "Use a relevant endpoint or memory reference to check a claim in your case report.",
      "links": [
        [
          "13Cubed · free videos",
          "https://www.youtube.com/@13Cubed"
        ],
        [
          "13Cubed · Investigating Windows Endpoints · paid",
          "https://training.13cubed.com/investigating-windows-endpoints"
        ],
        [
          "13Cubed · Investigating Windows Memory · paid",
          "https://training.13cubed.com/investigating-windows-memory"
        ],
        [
          "The Art of Memory Forensics · book",
          "https://www.wiley-vch.de/en/areas-interest/computing-computer-sciences/the-art-of-memory-forensics-978-1-118-82509-9"
        ]
      ],
      "id": "forensic-depth"
    },
    {
      "label": "Additional references",
      "text": "Open a reference only when it answers a specific question.",
      "links": [
        [
          "Windows Internals · Parts 1 and 2",
          "https://learn.microsoft.com/en-us/sysinternals/resources/windows-internals"
        ],
        [
          "Windows 10 System Programming · Pavel Yosifovich",
          "https://scorpiosoftware.net/books/"
        ],
        [
          "Microsoft · Autoruns",
          "https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns"
        ]
      ]
    }
  ]
};
