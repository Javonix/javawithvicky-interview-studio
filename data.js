window.QUESTION_BANK = [
 {
  "id": "q001",
  "companies": [
   1,
   2,
   3,
   7,
   8
  ],
  "topic": "Core Java",
  "question": "What are the main Java 8 features? How did Java 8 improve on Java 7?",
  "answer": "Lambda expressions and method references enable functional-style programming. Streams compose transformations and reductions without manual loops; Optional models absent return values. Interfaces gained default and static methods, java.time introduced immutable date/time APIs, and CompletableFuture supports composable async operations. Example: employees.stream().filter(e -> e.active()).map(Employee::name).collect(Collectors.toList()). Explain that streams are lazy until a terminal operation and parallel streams are not automatically faster.",
  "keywords": [
   "lambda",
   "stream",
   "optional",
   "default",
   "CompletableFuture"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q002",
  "companies": [
   2,
   3
  ],
  "topic": "Core Java",
  "question": "Compare features introduced in Java 8, 11, 17 and 21.",
  "answer": "Java 8 brought lambdas, streams and Optional. Java 11 added the standardized HTTP Client, String.isBlank/lines/strip and Files.readString/writeString. Java 17 LTS includes records (finalized in 16), sealed classes (finalized in 17), switch expressions and text blocks from earlier versions. Java 21 LTS finalized virtual threads, record patterns, pattern matching for switch and sequenced collections. Clarify which release finalized a feature rather than implying every feature debuted in the LTS release.",
  "keywords": [
   "streams",
   "http client",
   "records",
   "sealed",
   "virtual threads"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q003",
  "companies": [
   1,
   5
  ],
  "topic": "Concurrency",
  "question": "What is CompletableFuture and how do you use it?",
  "answer": "CompletableFuture represents a future result and implements CompletionStage for chaining nonblocking callbacks. supplyAsync returns a value; runAsync performs a task without one. thenApply transforms a value, thenCompose flattens a dependent future, thenCombine combines independent tasks, and exceptionally/handle recover or transform failures. Choose a bounded executor for blocking I/O, apply timeouts and avoid join() inside a constrained executor. Example: priceFuture.thenCombine(stockFuture, Quote::new).orTimeout(2, TimeUnit.SECONDS).",
  "keywords": [
   "async",
   "thenCompose",
   "thenCombine",
   "exception",
   "executor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q004",
  "companies": [
   1,
   7
  ],
  "topic": "Core Java",
  "question": "What is Optional? When should you use of, ofNullable, empty and fallback methods?",
  "answer": "Optional<T> is a container for a value that may be absent. Optional.of(employee) requires a non-null employee and throws NullPointerException otherwise; ofNullable permits null; empty represents absence. Use map, flatMap, filter and orElseThrow to compose logic. orElse evaluates its fallback eagerly; orElseGet calls a supplier only when empty. Prefer it for return types and do not blindly call get() or put null inside an Optional variable.",
  "keywords": [
   "ofNullable",
   "empty",
   "orElseGet",
   "map",
   "return"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q005",
  "companies": [
   1
  ],
  "topic": "Coding",
  "question": "Removing from an ArrayList in a for-each loop: will it work? Explain ConcurrentModificationException.",
  "answer": "An enhanced for loop uses an Iterator. Calling list.remove(digit) structurally changes the list outside that iterator; a fail-fast iterator may throw ConcurrentModificationException on subsequent iteration. It is best-effort, not a synchronization guarantee. Use iterator.remove() after next(), or digits.removeIf(n -> n == 2). ConcurrentModificationException can also arise in a single thread.",
  "keywords": [
   "iterator",
   "structural",
   "removeIf",
   "fail-fast"
  ],
  "code": "List<Integer> digits = new ArrayList<>(Arrays.asList(1,2,3,4,5));\ndigits.removeIf(n -> n == 2);\n// Or iterate with Iterator<Integer> and call iterator.remove().",
  "level": "Coding"
 },
 {
  "id": "q006",
  "companies": [
   1,
   7,
   8,
   12
  ],
  "topic": "Concurrency",
  "question": "How does ConcurrentHashMap work internally? Compare it with HashMap.",
  "answer": "Modern ConcurrentHashMap (Java 8+) uses a bucket array, CAS for empty-bin updates and synchronization on occupied bins when needed, with tree bins for heavily collided buckets. Reads generally avoid locking; resizing can be assisted by multiple threads. It disallows null keys and values, and its iterators are weakly consistent. HashMap is not thread-safe and allows a null key and null values. Use atomic methods like computeIfAbsent, merge or putIfAbsent for compound updates; get followed by put is not atomic.",
  "keywords": [
   "CAS",
   "bin",
   "synchronization",
   "weakly consistent",
   "computeIfAbsent"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q007",
  "companies": [
   1
  ],
  "topic": "Coding",
  "question": "Check whether a string is a palindrome using a simple loop.",
  "answer": "Compare characters at two pointers moving inward; a mismatch returns false. A null-input policy should be stated. This implementation is case-sensitive and treats spaces as characters. Time O(n), extra space O(1). Follow-up: normalize case and skip punctuation if the interviewer requests it.",
  "keywords": [
   "two pointers",
   "O(n)",
   "mismatch"
  ],
  "code": "static boolean palindrome(String s) {\n  if (s == null) return false;\n  for (int i = 0, j = s.length()-1; i < j; i++, j--)\n    if (s.charAt(i) != s.charAt(j)) return false;\n  return true;\n}",
  "level": "Coding"
 },
 {
  "id": "q008",
  "companies": [
   1
  ],
  "topic": "Coding",
  "question": "Group Mango, Papaya, Apple and Banana by string length using streams.",
  "answer": "Use groupingBy with String::length as the classifier. The resulting map contains key 5 with Mango and Apple, and key 6 with Papaya and Banana. Use LinkedHashMap as the map factory if insertion-order iteration of keys matters. Time O(n) for grouping references.",
  "keywords": [
   "groupingBy",
   "classifier",
   "length",
   "map"
  ],
  "code": "List<String> fruits = Arrays.asList(\"Mango\",\"Papaya\",\"Apple\",\"Banana\");\nMap<Integer,List<String>> result = fruits.stream()\n    .collect(Collectors.groupingBy(String::length));\n// {5=[Mango, Apple], 6=[Papaya, Banana]}",
  "level": "Coding"
 },
 {
  "id": "q009",
  "companies": [
   1,
   2,
   5,
   12
  ],
  "topic": "Kafka",
  "question": "Explain how Kafka works and how you have used it in a project.",
  "answer": "A producer sends records to a topic. Topics are partitioned across brokers; partition leaders order records and replicas improve availability. Consumers in a group divide partitions and keep offsets. Describe an actual use case, e.g., account events published after a committed transaction using an outbox; downstream consumers update projections idempotently. Mention message keys for per-key order, acknowledgments, retry/DLT, consumer lag and monitoring. Do not claim production Kafka experience if it was a POC.",
  "keywords": [
   "producer",
   "partition",
   "broker",
   "offset",
   "consumer group"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q010",
  "companies": [
   1,
   2,
   3,
   11
  ],
  "topic": "Project & Leadership",
  "question": "Explain your project architecture, project flow and your role.",
  "answer": "Answer as a flow: business objective → client/UI → gateway/authentication → service boundaries → database and event integration → deployment/monitoring → your ownership and a challenge. For an airline example, request enters the gateway, membership/account services validate and update an account, adapters integrate channel partners, and events notify downstream consumers. Explain your specific contributions (e.g., gateway migration, Java upgrades or adapter changes) and outcomes honestly. Prepare a one-minute diagram and one trade-off instead of listing tools.",
  "keywords": [
   "gateway",
   "service",
   "database",
   "role",
   "monitoring"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q011",
  "companies": [
   1,
   10
  ],
  "topic": "Cloud & DevOps",
  "question": "Which GCP services have you used? How do GCP integrations work?",
  "answer": "Separate hands-on experience from study. A possible architecture uses API Gateway for ingress, Cloud Run for stateless services, Pub/Sub for asynchronous integration, Cloud Storage for files, Workflows for orchestration and Cloud Run functions for event processing. Give a real example with authentication via service accounts, schema validation, retries and dead-letter handling. If you have AWS rather than GCP experience, map equivalent concepts without misrepresenting exposure.",
  "keywords": [
   "Pub/Sub",
   "Cloud Run",
   "Cloud Storage",
   "Workflows",
   "service account"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q012",
  "companies": [
   1
  ],
  "topic": "Spring Boot",
  "question": "What is a Spring bean? What happens when multiple beans have the same type?",
  "answer": "A bean is an object instantiated, configured and managed by the Spring IoC container. Register using stereotype annotations or @Bean in a configuration class. A dependency injection point requiring one bean can fail with NoUniqueBeanDefinitionException if multiple candidates remain ambiguous. Use @Qualifier for explicit selection or @Primary for a default; use constructor injection. For multiple data sources, define distinct DataSource, EntityManagerFactory and transaction manager beans and qualify repository configuration.",
  "keywords": [
   "IoC",
   "Bean",
   "Qualifier",
   "Primary",
   "constructor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q013",
  "companies": [
   1
  ],
  "topic": "Spring Boot",
  "question": "How do you diagnose slow Spring Boot startup and enable lazy initialization?",
  "answer": "Measure startup before optimizing; inspect application startup events/Actuator startup endpoint where configured, bean initialization, classpath scanning, migrations, DNS/remote calls and connection pools. Remove unneeded dependencies/auto-configurations, avoid expensive work in constructors, and defer optional tasks. @Lazy delays individual bean initialization; spring.main.lazy-initialization=true enables global lazy initialization but can shift failures and latency to the first request. Prefer measured tuning and readiness probes; do not hide mandatory initialization failures.",
  "keywords": [
   "startup",
   "Lazy",
   "readiness",
   "bean",
   "measure"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q014",
  "companies": [
   1
  ],
  "topic": "Spring Boot",
  "question": "How do you read application.properties and multiple profiles/configuration files?",
  "answer": "Use type-safe @ConfigurationProperties with validation for grouped settings, @Value for individual values, and Environment for dynamic lookups. Spring Boot automatically reads application-{profile}.properties or YAML for active profiles. Set spring.profiles.active externally; use spring.config.import for additional locations and @PropertySource for supported property files when appropriate. Keep secrets outside source control and understand precedence (environment/command-line can override config).",
  "keywords": [
   "ConfigurationProperties",
   "Value",
   "profiles",
   "config.import",
   "precedence"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q015",
  "companies": [
   1,
   3,
   7
  ],
  "topic": "Core Java",
  "question": "Explain the Stream API, intermediate and terminal operations.",
  "answer": "Streams express pipelines over data sources; they do not store elements. Intermediate operations such as filter, map, sorted and distinct create another stream and are usually lazy. Terminal operations such as collect, reduce, count or forEach trigger processing once; without a terminal operation the pipeline does no work. Streams cannot be reused after a terminal operation. Keep operations stateless/non-interfering and use associative reductions for parallel processing.",
  "keywords": [
   "lazy",
   "filter",
   "map",
   "collect",
   "terminal"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q016",
  "companies": [
   1
  ],
  "topic": "Project & Leadership",
  "question": "Which AI tools or services have you used in your project?",
  "answer": "Describe only actual experience: for example, use AI assistance to draft tests, explain code or review alternatives, then validate via compilation, unit tests, security scanning and human review. Avoid exposing proprietary code, credentials or personal data to an unapproved tool. If experimenting with an AI-powered feature, explain the API, prompt constraints, evaluation, latency and cost; distinguish a POC from production.",
  "keywords": [
   "test",
   "review",
   "privacy",
   "validation",
   "POC"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q017",
  "companies": [
   1,
   5
  ],
  "topic": "Project & Leadership",
  "question": "Have you worked as an individual contributor or handled a team? How do you manage people?",
  "answer": "State your actual scope. As a senior IC, explain ownership of design, code reviews, mentoring, estimation, production triage and collaboration. As a lead, add clear goals, delegation by strengths, regular feedback, risk tracking and removing blockers. Use a STAR example where you helped delivery without exaggerating direct reports. Measure outcomes through quality, predictability and team learning, not just story count.",
  "keywords": [
   "ownership",
   "mentoring",
   "feedback",
   "STAR",
   "delivery"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q018",
  "companies": [
   2
  ],
  "topic": "Project & Leadership",
  "question": "Compare banking and airline domain requirements.",
  "answer": "Both require reliable transactions, security, auditability and integrations. Banking prioritizes ledger correctness, reconciliation, regulatory controls and fraud prevention; airline flows include inventory, pricing, booking, passenger servicing, loyalty and partner/carrier integration. For example, booking availability may tolerate some eventual consistency with controlled reservation expiry, while ledger entries require strong consistency and audit. Compare domains using actual responsibilities, not stereotypes.",
  "keywords": [
   "ledger",
   "booking",
   "consistency",
   "audit",
   "loyalty"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q019",
  "companies": [
   2
  ],
  "topic": "Coding",
  "question": "Validate balanced brackets: {[()]} is true, {[(])} is false.",
  "answer": "Use a stack of opening brackets. For every closing bracket, pop a matching opener; reject empty-stack or mismatched cases. Return true only if the stack is empty at the end. This code rejects non-bracket characters; clarify whether they should instead be ignored. Time O(n), space O(n).",
  "keywords": [
   "stack",
   "Deque",
   "pair",
   "empty",
   "O(n)"
  ],
  "code": "static boolean balanced(String s) {\n  Deque<Character> stack = new ArrayDeque<>();\n  for (char c : s.toCharArray()) {\n    if (c=='(' || c=='[' || c=='{') stack.push(c);\n    else {\n      if (stack.isEmpty()) return false;\n      char x=stack.pop();\n      if (!((x=='(' && c==')') || (x=='[' && c==']') || (x=='{' && c=='}'))) return false;\n    }\n  }\n  return stack.isEmpty();\n}",
  "level": "Coding"
 },
 {
  "id": "q020",
  "companies": [
   2
  ],
  "topic": "Coding",
  "question": "Compress aaabbbccdd as 3a3b2c2d.",
  "answer": "This is run-length encoding, not global character frequency. Track each contiguous run, append its count followed by the character, and flush the final run. Empty strings return empty. Complexity O(n) time and O(n) output; StringBuilder avoids repeated immutable concatenation.",
  "keywords": [
   "run",
   "count",
   "StringBuilder",
   "contiguous"
  ],
  "code": "static String compress(String s) {\n StringBuilder out=new StringBuilder();\n for(int i=0;i<s.length();) {\n   int j=i+1;\n   while(j<s.length() && s.charAt(j)==s.charAt(i)) j++;\n   out.append(j-i).append(s.charAt(i));\n   i=j;\n }\n return out.toString();\n}",
  "level": "Coding"
 },
 {
  "id": "q021",
  "companies": [
   2
  ],
  "topic": "Core Java",
  "question": "What is the String Pool in Java?",
  "answer": "String literals and interned strings can share a canonical String instance. String a=\"java\"; String b=\"java\"; typically a==b is true because both refer to the same pooled literal. new String(\"java\") creates another object, so use equals for content equality. String.intern returns a canonical representation; excessive interning may retain strings and should be measured. String immutability enables safe sharing.",
  "keywords": [
   "intern",
   "literal",
   "equals",
   "immutable"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q022",
  "companies": [
   2,
   3,
   7,
   8,
   12,
   13
  ],
  "topic": "Microservices",
  "question": "Which microservices design patterns do you know? Explain why you use them.",
  "answer": "Patterns solve different failure modes: API Gateway centralizes ingress policies; Service Discovery finds instances; Circuit Breaker prevents cascading failures; Saga coordinates distributed business transactions with compensations; Transactional Outbox avoids dual-write inconsistency; Strangler Fig gradually migrates a legacy app. Discuss a concrete use case, limitations and observability for each selected pattern. Do not imply all patterns are required in every architecture.",
  "keywords": [
   "gateway",
   "discovery",
   "circuit breaker",
   "saga",
   "outbox"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q023",
  "companies": [
   2,
   8
  ],
  "topic": "Microservices",
  "question": "What is an API Gateway? How is it different from a load balancer?",
  "answer": "A gateway is an application-facing entry point for routing, authentication, policy enforcement, rate limiting and sometimes aggregation. A load balancer primarily distributes traffic across healthy instances. For example Spring Cloud Gateway routes /accounts to account-service and applies filters; the service discovery/load balancer resolves instances. Do not put business logic or indiscriminate retries in the gateway; make it highly available and observe latency.",
  "keywords": [
   "routing",
   "authentication",
   "rate limiting",
   "load balancer",
   "filters"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q024",
  "companies": [
   2,
   3,
   5,
   7,
   8,
   13
  ],
  "topic": "Microservices",
  "question": "Explain Saga, choreography versus orchestration, and distributed transactions.",
  "answer": "A Saga splits a distributed transaction into local transactions and compensating actions. In an order flow, reserve inventory, authorize payment, confirm order; if payment fails, release inventory. Choreography uses events and decentralized reactions; orchestration uses a coordinator/state machine. Pair durable events/outbox with idempotency, correlation IDs, retry and timeout policies. Compensation is business undo, not ACID rollback; expect eventual consistency and plan for failed compensation.",
  "keywords": [
   "local transaction",
   "compensation",
   "choreography",
   "orchestration",
   "idempotency"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q025",
  "companies": [
   2,
   5,
   7,
   8
  ],
  "topic": "Microservices",
  "question": "How do you find which service is down and prevent cascading failures?",
  "answer": "Start with symptoms, request IDs and golden signals (latency, traffic, errors, saturation). Distributed tracing shows the failing downstream span; logs, metrics, health/readiness checks and service discovery reveal unhealthy instances. Use bounded timeouts, circuit breakers, bulkheads and limited retries with jitter on safe calls. Choose a meaningful fallback only when semantics allow; return appropriate error responses or queue work where business requirements permit.",
  "keywords": [
   "tracing",
   "timeout",
   "circuit breaker",
   "bulkhead",
   "fallback"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q026",
  "companies": [
   2
  ],
  "topic": "Spring Boot",
  "question": "How do you implement API validation?",
  "answer": "Use Bean Validation annotations (@NotBlank, @Size, @Min, @Email) on request DTOs and @Valid/@Validated at boundary methods. Use custom constraints for cross-field rules and enforce domain invariants in the service layer; database constraints protect integrity. Return consistent 400/422 errors with field names but never expose sensitive data. Validate external response schemas and use parameterized queries rather than treating validation as a security substitute.",
  "keywords": [
   "Valid",
   "Validated",
   "DTO",
   "constraint",
   "400"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q027",
  "companies": [
   2,
   5,
   7,
   10,
   12,
   14
  ],
  "topic": "Security",
  "question": "What is JWT? Explain the JWT authentication and authorization flow.",
  "answer": "A typical signed JWT has header, payload and signature; payload is Base64URL-encoded, not secret. The identity provider authenticates the user and issues a short-lived access token. Clients send Authorization: Bearer <token> over HTTPS. Spring Security Resource Server verifies signature with trusted keys, issuer, expiry and expected audience, then maps scopes/roles for endpoint authorization. Rotate signing keys, do not log tokens, and use refresh tokens via the authorization server; use revocation or short expiry for risk control.",
  "keywords": [
   "signature",
   "issuer",
   "audience",
   "expiry",
   "bearer"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q028",
  "companies": [
   2,
   5
  ],
  "topic": "Security",
  "question": "Authentication versus authorization: what is the difference?",
  "answer": "Authentication proves who the caller is; authorization determines what that identity may do. For example, verifying an OAuth/OIDC login authenticates an employee, but policy checks whether they may debit a specific account. Combine role/scope checks with object-level authorization to prevent horizontal access. 401 means missing/invalid authentication; 403 means authenticated but not allowed (typical REST usage).",
  "keywords": [
   "identity",
   "permission",
   "role",
   "401",
   "403"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q029",
  "companies": [
   2,
   10,
   12,
   13,
   14
  ],
  "topic": "Microservices",
  "question": "How do microservices communicate? Compare REST, Feign, WebClient, Kafka and Pub/Sub.",
  "answer": "REST gives synchronous request-response; OpenFeign is a declarative HTTP client, WebClient supports reactive async/nonblocking I/O, and gRPC provides typed efficient RPC. Kafka and Pub/Sub decouple producers and consumers with durable asynchronous messages. Use sync for immediate results, async for eventual updates, bursts and failure isolation. Apply deadlines, correlation IDs, versioned contracts, idempotency, and retries only for safe operations. Reactive code must avoid blocking event-loop threads.",
  "keywords": [
   "REST",
   "Feign",
   "WebClient",
   "Kafka",
   "async"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q030",
  "companies": [
   2,
   12
  ],
  "topic": "Spring Boot",
  "question": "How do you handle exceptions centrally and map HTTP status codes?",
  "answer": "Use @RestControllerAdvice with @ExceptionHandler to map domain errors to consistent ProblemDetail/DTO responses; log unexpected exceptions with trace IDs. Return 400 invalid input, 401 authentication, 403 forbidden, 404 missing resource, 409 conflicting state, 429 rate limit, 500 unexpected server error and 503 temporary service outage. Never expose stack traces or credentials. Handle exceptions at the appropriate boundary, preserve causes, and test error paths.",
  "keywords": [
   "ControllerAdvice",
   "ExceptionHandler",
   "ProblemDetail",
   "409",
   "503"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q031",
  "companies": [
   3
  ],
  "topic": "Core Java",
  "question": "What is an immutable class? Write one.",
  "answer": "An immutable object's observable state cannot change after construction. Make the class final, fields private final, initialize and validate in constructor, provide no mutators, and defensively copy mutable inputs/outputs. String is a standard example. Records are shallowly immutable, so mutable components still need defensive copies. Immutable objects are easier to share safely, though safe publication still matters.",
  "keywords": [
   "final",
   "private",
   "defensive copy",
   "constructor"
  ],
  "code": "final class Employee {\n private final String name;\n private final List<String> skills;\n Employee(String name,List<String> skills){\n   this.name=Objects.requireNonNull(name);\n   this.skills=Collections.unmodifiableList(new ArrayList<>(skills));\n }\n public String getName(){return name;}\n public List<String> getSkills(){return skills;}\n}",
  "level": "Core"
 },
 {
  "id": "q032",
  "companies": [
   3,
   5,
   7,
   14
  ],
  "topic": "Microservices",
  "question": "What are the benefits of microservices and Spring Boot? How would you start a new app?",
  "answer": "Microservices allow independent deployment/scaling, team ownership and isolated failures at the cost of distributed complexity, observability, network latency and eventual consistency. Start from domain requirements and bounded contexts, design service contracts and data ownership, then choose sync/async communication, security, observability and CI/CD. Spring Boot provides starters, auto-configuration, embedded server, configuration and Actuator, enabling consistent operational defaults. A modular monolith can be better if domain/teams do not justify distributed architecture.",
  "keywords": [
   "bounded context",
   "independent",
   "scaling",
   "Actuator",
   "trade-off"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q033",
  "companies": [
   4,
   10,
   13,
   14
  ],
  "topic": "Kafka",
  "question": "A receiving service is temporarily down. How do you ensure reliable delivery?",
  "answer": "Publish durable events via a broker and persist an outbox row in the same transaction as domain data; relay outbox events to Kafka. Configure replication, acks=all with suitable min.insync.replicas, and idempotent producers. Consumers commit offsets only after successful durable processing, with idempotent writes keyed by event ID, retries/backoff and dead-letter topics for poison events. Monitor lag and replay carefully. This gives at-least-once delivery with effectively-once business effect where dedupe is atomic; no blanket exactly-once guarantee across systems.",
  "keywords": [
   "outbox",
   "acks",
   "offset",
   "idempotent",
   "dead letter"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q034",
  "companies": [
   4
  ],
  "topic": "Coding",
  "question": "Print odd and even numbers using separate threads without modulo (%).",
  "answer": "Use bitwise (n & 1) to test parity and a shared monitor for coordination. wait releases the monitor, and a while guard handles spurious wakeups. notifyAll wakes the other worker; interruption stops both via a shared flag. The example prints 1–10 in order. Start and join both threads in the caller.",
  "keywords": [
   "bitwise",
   "wait",
   "notifyAll",
   "synchronized",
   "interrupt"
  ],
  "code": "class NumberPrinter {\n private int n=1; private final int limit=10; private boolean stop;\n synchronized void print(int parity) {\n  try {\n   while(!stop && n<=limit) {\n    while(!stop && n<=limit && (n & 1)!=parity) wait();\n    if(stop || n>limit) break;\n    System.out.println(n++); notifyAll();\n   }\n  } catch(InterruptedException e) {stop=true; Thread.currentThread().interrupt();}\n  finally {notifyAll();}\n }\n}\n// NumberPrinter p=new NumberPrinter();\n// new Thread(() -> p.print(1)).start();\n// new Thread(() -> p.print(0)).start();",
  "level": "Coding"
 },
 {
  "id": "q035",
  "companies": [
   4,
   11
  ],
  "topic": "Coding",
  "question": "Run-length encode AABCCCADD → A2B1C3A1D2 and aaabbcddd → a3b2c1d3 without grouping utilities.",
  "answer": "Use a two-pointer loop and append the letter before its run count. This works in both Java 7 and Java 8 without Collections/grouping utilities. A Stream reduction over characters is possible but a stateful run algorithm is clearer; do not pretend groupingBy preserves consecutive runs. For a Java 8 alternative, filter IntStream indices to run starts and use forEachOrdered to append the run count without grouping; the two-pointer Java 7 loop remains the simplest. O(n) time, O(n) output.",
  "keywords": [
   "run",
   "loop",
   "StringBuilder",
   "Java 7",
   "Java 8"
  ],
  "code": "static String encode(String s) {\n StringBuilder b=new StringBuilder();\n for(int i=0;i<s.length();) {\n  int j=i+1;\n  while(j<s.length() && s.charAt(j)==s.charAt(i)) j++;\n  b.append(s.charAt(i)).append(j-i); i=j;\n }\n return b.toString();\n}\n\nstatic String encode8(String s) {\n StringBuilder b = new StringBuilder();\n IntStream.range(0,s.length())\n  .filter(i -> i==0 || s.charAt(i)!=s.charAt(i-1))\n  .forEachOrdered(i -> {\n    int j=i+1;\n    while(j<s.length() && s.charAt(j)==s.charAt(i)) j++;\n    b.append(s.charAt(i)).append(j-i);\n  });\n return b.toString();\n}",
  "level": "Coding"
 },
 {
  "id": "q036",
  "companies": [
   4
  ],
  "topic": "JPA & Database",
  "question": "How can Spring Data JPA retrieve data from tables with no entity classes?",
  "answer": "Use JdbcTemplate/NamedParameterJdbcTemplate for direct SQL with row mapping, or EntityManager.createNativeQuery for scalar/Object[] results. A Spring Data repository still needs a managed entity as its domain type, but a native query on an existing repository can return interface projections when column aliases match getters. For complex data, use explicit DTO mapping. Never concatenate untrusted SQL; bind parameters, manage read transaction scope, and test mappings.",
  "keywords": [
   "native query",
   "EntityManager",
   "JdbcTemplate",
   "projection",
   "parameters"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q037",
  "companies": [
   5,
   6,
   11
  ],
  "topic": "Project & Leadership",
  "question": "Tell me about yourself, your experience, projects, day-to-day work and technologies.",
  "answer": "Give a 60–90 second summary: senior Java engineer with 11 years of experience; relevant Java/Spring Boot, microservices, REST, JPA, AWS, CI/CD and recent practice in Kafka/React; describe one recent airline/loyalty project, ownership, and a specific contribution such as migrating a gateway or updating adapters. Explain typical work from requirement → design → implementation → tests/review → release/support. Mention number of projects only when you can verify it; adapt to your real CV.",
  "keywords": [
   "experience",
   "project",
   "ownership",
   "Java",
   "Spring Boot"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q038",
  "companies": [
   5
  ],
  "topic": "Core Java",
  "question": "Compare ArrayList, HashMap and ConcurrentHashMap.",
  "answer": "ArrayList is an ordered resizable array of elements, O(1) indexed access and amortized O(1) append; middle inserts/removes are O(n). HashMap stores unique keys mapped to values with average O(1) lookup and no ordering/thread safety guarantee. ConcurrentHashMap is designed for concurrent key-value operations with weakly consistent iteration and no null keys/values. Choose based on access pattern and thread safety; do not use maps as substitutes for lists.",
  "keywords": [
   "list",
   "map",
   "key",
   "concurrent",
   "lookup"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q039",
  "companies": [
   5,
   8
  ],
  "topic": "Concurrency",
  "question": "What are synchronization, volatile and synchronized?",
  "answer": "synchronized provides mutual exclusion and happens-before visibility through a monitor; one thread runs a protected critical section at a time. volatile offers visibility and ordering for reads/writes, but not atomicity for compound operations like count++. Use volatile for a stop flag, synchronized/Lock for compound invariants, AtomicInteger for atomic counters. Minimize lock scope and avoid holding locks while doing slow I/O.",
  "keywords": [
   "monitor",
   "visibility",
   "atomicity",
   "volatile",
   "happens-before"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q040",
  "companies": [
   5,
   7
  ],
  "topic": "Spring Boot",
  "question": "Difference between @Controller, @Service and @Repository; can they be interchanged?",
  "answer": "All are specialized @Component stereotypes and can register beans during component scanning. @Controller is detected as an MVC handler (REST usually @RestController); @Service signals business logic; @Repository marks persistence and can enable exception translation when configured. Interchanging might still inject the bean but break handler detection, translation or conventions. Use the correct annotation to preserve framework behavior and architecture.",
  "keywords": [
   "component",
   "MVC",
   "service",
   "repository",
   "exception translation"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q041",
  "companies": [
   5,
   7
  ],
  "topic": "Spring Boot",
  "question": "How does @Transactional work internally and what are propagation modes?",
  "answer": "A Spring AOP proxy intercepts eligible calls, opens or joins a transaction via a transaction manager, invokes the target and commits/rolls back. Default REQUIRED joins or creates; REQUIRES_NEW suspends the outer transaction; SUPPORTS joins if present; MANDATORY requires one; NOT_SUPPORTED suspends; NEVER forbids; NESTED may use savepoints when supported. Default rollback on unchecked exceptions and Errors, configurable rollbackFor. Self-invocation bypasses proxy advice in proxy mode. Keep transactions short and avoid remote I/O inside them.",
  "keywords": [
   "proxy",
   "REQUIRED",
   "REQUIRES_NEW",
   "rollback",
   "self-invocation"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q042",
  "companies": [
   5,
   14
  ],
  "topic": "Security",
  "question": "How do you secure REST APIs at application and database level?",
  "answer": "Use HTTPS, Spring Security with validated OAuth access tokens, least-privilege scopes and object-level checks, secure defaults, rate limiting, audit logs and input validation. Keep database access private, TLS-enabled, and restricted to service-specific users/permissions; use parameterized queries, encryption at rest with managed keys, backups, rotation and secret management. Protect logs from sensitive data and scan dependencies. For browser cookie sessions configure CSRF and safe cookie flags; CORS is not authentication.",
  "keywords": [
   "HTTPS",
   "authorization",
   "least privilege",
   "parameterized",
   "secret"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q043",
  "companies": [
   5
  ],
  "topic": "Security",
  "question": "What is OAuth 2.0? How is it used for authentication and authorization?",
  "answer": "OAuth 2.0 is delegated authorization: resource owner grants a client access to resource APIs via an authorization server and access token. OpenID Connect adds authentication and ID tokens. For user-facing apps prefer Authorization Code + PKCE; service-to-service can use client credentials. Resource server validates token and scopes; refresh tokens are exchanged with the authorization server, not APIs. Do not use a bearer token as proof of identity without appropriate validated claims and flow.",
  "keywords": [
   "authorization server",
   "access token",
   "PKCE",
   "OIDC",
   "scope"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q044",
  "companies": [
   5,
   6
  ],
  "topic": "Project & Leadership",
  "question": "How do you manage production failures, releases and recent project challenges?",
  "answer": "For an incident, assess impact and severity, communicate status, inspect alerts/traces/logs and recent changes, mitigate (rollback/feature flag/traffic reroute), verify recovery, then RCA and prevention. Describe a release process: branch and PR review, automated unit/integration tests, scans, immutable artifact, staging/UAT and approval, progressive deployment, smoke checks and rollback. Use STAR for a real challenge, explicitly state your contribution and measured or observed results rather than inventing metrics.",
  "keywords": [
   "impact",
   "rollback",
   "RCA",
   "CI/CD",
   "STAR"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q045",
  "companies": [
   5,
   7
  ],
  "topic": "Concurrency",
  "question": "What are virtual threads and when are they useful?",
  "answer": "Virtual threads, finalized in Java 21, are lightweight Java threads scheduled by the JVM on platform carrier threads. Blocking I/O can unmount a virtual thread so carriers serve other tasks, enabling high concurrency while keeping imperative code. They improve throughput for I/O-bound blocking workloads, not CPU-bound speed. Use one virtual thread per task, bound scarce resources like database pools, watch blocking behavior and benchmark on your JDK. Example: Executors.newVirtualThreadPerTaskExecutor().",
  "keywords": [
   "Java 21",
   "carrier",
   "I/O",
   "throughput",
   "executor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q046",
  "companies": [
   6
  ],
  "topic": "Core Java",
  "question": "What is a class in Java?",
  "answer": "A class is a type definition specifying state (fields), behavior (methods) and construction. Objects are instances with their own instance state; static members belong to the class. Classes support encapsulation and inheritance through extends and interfaces through implements. Example: an Account class encapsulates balance and exposes validated debit/credit methods, preserving invariants rather than exposing fields.",
  "keywords": [
   "object",
   "field",
   "method",
   "encapsulation",
   "constructor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q047",
  "companies": [
   6,
   12
  ],
  "topic": "Core Java",
  "question": "What is String? Compare String, StringBuilder and StringBuffer.",
  "answer": "String is immutable and its contents cannot be modified; operations create new values conceptually. StringBuilder is mutable, unsynchronized and normally preferred for local concatenation loops. StringBuffer synchronizes individual methods, but compound sequences may still need external coordination. Use equals for content comparison; pool literals to share immutable values. Don't rely on StringBuffer simply to solve all concurrency problems.",
  "keywords": [
   "immutable",
   "StringBuilder",
   "StringBuffer",
   "synchronized",
   "equals"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q048",
  "companies": [
   6
  ],
  "topic": "Core Java",
  "question": "Explain the Java exception hierarchy.",
  "answer": "Throwable has Error and Exception branches. Error usually represents serious JVM/system conditions not normally caught for recovery. Checked exceptions (e.g. IOException) must be caught or declared; RuntimeException and its subclasses are unchecked. Use specific domain exceptions, try-with-resources for closeable resources, preserve cause, and avoid catch Throwable or swallowing errors. Translate failures at service boundaries; do not use exceptions for ordinary control flow.",
  "keywords": [
   "Throwable",
   "Error",
   "checked",
   "RuntimeException",
   "try-with-resources"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q049",
  "companies": [
   7
  ],
  "topic": "Coding",
  "question": "Find the first repeating character in ravindra.",
  "answer": "Scan from left to right and add characters to a HashSet. For \"ravindra\", the first duplicate encountered is r (index 6); a repeats at index 7. Clarify ambiguity: the first character in original order that occurs multiple times is also r for this input, but in general it requires frequency counting followed by original-order scan. O(n) time, O(k) space.",
  "keywords": [
   "HashSet",
   "scan",
   "duplicate",
   "order"
  ],
  "code": "static Optional<Character> firstRepeat(String s) {\n Set<Character> seen=new HashSet<>();\n for(char c:s.toCharArray()) if(!seen.add(c)) return Optional.of(c);\n return Optional.empty();\n}",
  "level": "Coding"
 },
 {
  "id": "q050",
  "companies": [
   7
  ],
  "topic": "Core Java",
  "question": "What are records? When were they introduced and how do they work?",
  "answer": "Records were previewed in Java 14/15 and finalized in Java 16. They are transparent immutable-by-reference data carriers with generated component accessors, constructor, equals, hashCode and toString. A record can implement interfaces and define validation in a compact constructor, but cannot extend another class or add instance fields. Mutable components remain mutable unless defensively copied. Example: record Money(BigDecimal amount,String currency) {}.",
  "keywords": [
   "Java 16",
   "accessor",
   "constructor",
   "equals",
   "shallow"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q051",
  "companies": [
   7
  ],
  "topic": "Core Java",
  "question": "Difference between Stream map() and flatMap().",
  "answer": "map transforms each input element into exactly one output value (which may itself be a list). flatMap maps each element to a stream and flattens those streams into one stream, producing zero/many elements. Example: orders.stream().flatMap(o -> o.items().stream()).map(Item::sku).distinct().collect(toList()). Optional.flatMap avoids nested Optional in the same way.",
  "keywords": [
   "map",
   "flatMap",
   "flatten",
   "stream",
   "one-to-many"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q052",
  "companies": [
   7
  ],
  "topic": "Core Java",
  "question": "What are functional interfaces and built-in Java 8 functional interfaces? What changed in interfaces?",
  "answer": "A functional interface has one abstract method (excluding qualifying Object methods), supports lambda/method reference implementation, and may have default/static methods. @FunctionalInterface allows compiler checking. Predicate<T> tests boolean, Function<T,R> maps, Consumer<T> consumes, Supplier<T> supplies; BiFunction/BiPredicate take two arguments. Java 8 added default and static interface methods for API evolution. Predicate<Employee> active = Employee::isActive; filter(active) is a practical use.",
  "keywords": [
   "Predicate",
   "Function",
   "Consumer",
   "Supplier",
   "default"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q053",
  "companies": [
   7,
   14
  ],
  "topic": "Spring Boot",
  "question": "How is Spring Boot different from Spring MVC?",
  "answer": "Spring MVC is the request-routing web framework with DispatcherServlet, controllers, binding and view/response handling. Spring Boot is an application bootstrap and opinionated configuration layer that can auto-configure Spring MVC and embedded servers, supply starters and production features such as Actuator. Boot does not replace MVC; it reduces manual setup. Choose MVC for synchronous servlet use, WebFlux for reactive requirements when appropriate.",
  "keywords": [
   "DispatcherServlet",
   "auto-configuration",
   "starter",
   "embedded",
   "Actuator"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q054",
  "companies": [
   7
  ],
  "topic": "Microservices",
  "question": "What is Service Discovery?",
  "answer": "Dynamic instances register health and network location with a registry or platform service; clients or load balancers resolve by logical service name. Eureka/Consul are examples; Kubernetes Service and DNS often replace a separate application registry. Handle registry outage, stale data, health/readiness and client caching. Discovery is about locating service instances, not authenticating requests.",
  "keywords": [
   "registry",
   "Eureka",
   "DNS",
   "health",
   "load balancer"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q055",
  "companies": [
   7
  ],
  "topic": "Cloud & DevOps",
  "question": "Compare AWS Lambda and EC2; when would you use each?",
  "answer": "Lambda runs event-triggered functions with managed infrastructure and pay-per-use execution; watch cold starts, limits, concurrency and execution duration. EC2 supplies virtual machines with configurable OS/networking and sustained capacity; you manage patching and scaling (or managed orchestration). Choose Lambda for event-driven short tasks, EC2/ECS for long-running processes or fine-grained control. Evaluate cost under actual traffic, dependencies, latency and operational needs.",
  "keywords": [
   "serverless",
   "VM",
   "event",
   "cold start",
   "scaling"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q056",
  "companies": [
   7
  ],
  "topic": "Cloud & DevOps",
  "question": "What is Terraform and how do you use it safely?",
  "answer": "Terraform is declarative infrastructure-as-code. Define providers/resources/modules, run init, plan and apply through reviewed CI/CD. State tracks resource identities; use encrypted remote state with locking, least privilege and secrets outside configuration/state where possible. Review plans for destructive changes, use separate environments and reusable modules, detect drift and avoid manual console edits. Rollback may require an explicit corrective plan, not just an older file.",
  "keywords": [
   "IaC",
   "plan",
   "apply",
   "state",
   "locking"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q057",
  "companies": [
   7
  ],
  "topic": "Cloud & DevOps",
  "question": "How does Docker work and how do you deploy with Docker/Kubernetes?",
  "answer": "A Docker image is layered immutable filesystem plus metadata; containers are running isolated processes sharing host kernel through namespaces/cgroups. Build multi-stage images, use trusted pinned base, non-root user, minimal runtime and scans; push to a registry. Kubernetes/ECS runs replicas, service routing, probes, configuration/secrets and controlled rolling updates. Deploy immutable digests, observe health and rollback on failed rollout; persist data outside ephemeral containers.",
  "keywords": [
   "image",
   "container",
   "registry",
   "probe",
   "rolling"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q058",
  "companies": [
   7,
   10
  ],
  "topic": "Cloud & DevOps",
  "question": "How do you implement logging and monitoring using Prometheus and Grafana?",
  "answer": "Use SLF4J facade with Logback or Log4j2 backend; emit structured logs with service, level, correlation/trace ID and no sensitive data. Actuator/Micrometer exposes metrics such as /actuator/prometheus when configured; Prometheus periodically scrapes targets, stores labeled time series and evaluates alert rules. Grafana visualizes dashboards. Logs describe events; metrics quantify behavior; traces tie cross-service spans. Secure monitoring endpoints, avoid cardinality explosions and define SLO-based alerts.",
  "keywords": [
   "SLF4J",
   "Micrometer",
   "Prometheus",
   "Grafana",
   "trace"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q059",
  "companies": [
   8
  ],
  "topic": "JVM & Performance",
  "question": "Explain JVM architecture, memory management, heap and generations.",
  "answer": "The JVM loads, verifies, links and initializes classes, executes bytecode via interpreter/JIT, and provides garbage collection and runtime services. Runtime areas include per-thread stacks (frames/locals), PC and native stacks; shared heap for objects and method metadata (HotSpot metaspace). Generational collectors exploit short-lived objects; young collections reclaim short-lived objects and surviving objects may promote to old. Exact heap layout depends on collector. Diagnose with GC logs, thread/heap dumps, JFR and metrics before tuning.",
  "keywords": [
   "class loading",
   "JIT",
   "heap",
   "stack",
   "metaspace"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q060",
  "companies": [
   8
  ],
  "topic": "JVM & Performance",
  "question": "What is G1 Garbage Collector? Explain young and old collections.",
  "answer": "G1 partitions heap into regions assigned to Eden, Survivor, Old and humongous roles, rather than fixed contiguous generations. It performs young evacuations and concurrent marking, then mixed collections to reclaim selected old regions alongside young. It tries to meet a pause-time target but is not a hard real-time guarantee. Inspect allocation rate, live-set size, pause percentiles and evacuation failures; right-size heap and benchmark before changing GC options.",
  "keywords": [
   "region",
   "marking",
   "evacuation",
   "mixed",
   "pause"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q061",
  "companies": [
   8
  ],
  "topic": "Core Java",
  "question": "What is LRU cache? Implement it with LinkedHashMap.",
  "answer": "LRU evicts the least recently accessed item when capacity is exceeded. LinkedHashMap in access-order mode keeps a doubly linked ordering and removeEldestEntry can evict the eldest on insertion. O(1) average access/update. This implementation is not thread-safe; use external synchronization or a mature bounded concurrent cache like Caffeine for production with TTL/statistics.",
  "keywords": [
   "LinkedHashMap",
   "access order",
   "eviction",
   "capacity"
  ],
  "code": "class Lru<K,V> extends LinkedHashMap<K,V> {\n private final int capacity;\n Lru(int capacity){super(16,0.75f,true);this.capacity=capacity;}\n @Override protected boolean removeEldestEntry(Map.Entry<K,V> e){\n   return size()>capacity;\n }\n}",
  "level": "Core"
 },
 {
  "id": "q062",
  "companies": [
   8
  ],
  "topic": "Concurrency",
  "question": "Which Java collections are thread-safe?",
  "answer": "ConcurrentHashMap supports concurrent mappings, ConcurrentLinkedQueue a nonblocking queue, BlockingQueue coordinated producers/consumers, CopyOnWriteArrayList snapshot iteration optimized for read-heavy workloads. Collections.synchronizedList/Map wrap operations with synchronization but require externally locking during iteration/compound actions. Vector/Hashtable are legacy synchronized classes. Match collection to access patterns; thread-safe data structures do not automatically make multi-step business logic atomic.",
  "keywords": [
   "ConcurrentHashMap",
   "BlockingQueue",
   "CopyOnWrite",
   "synchronized",
   "atomic"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q063",
  "companies": [
   9
  ],
  "topic": "Coding",
  "question": "Find minimum deletions so remaining characters can be rearranged as a palindrome; return 0 or 2 where applicable.",
  "answer": "A palindrome permutation allows at most one odd frequency. Count the number of odd-frequency characters k; minimum deletions = max(0,k-1), because removing one character can turn one odd count even and leave one odd center. The PDF mentions expected 0/2 but general inputs may require 1 or more; clarify whether exactly two deletions or minimum deletions is required. Examples: aabb→0, aaabb→0, abc→2, ab→1. O(n) time, O(k) space.",
  "keywords": [
   "frequency",
   "odd",
   "permutation",
   "minimum"
  ],
  "code": "static int minDeletes(String s) {\n Map<Character,Integer> f=new HashMap<>();\n for(char c:s.toCharArray()) f.merge(c,1,Integer::sum);\n int odd=0;\n for(int count:f.values()) if((count & 1)==1) odd++;\n return Math.max(0,odd-1);\n}",
  "level": "Coding"
 },
 {
  "id": "q064",
  "companies": [
   10
  ],
  "topic": "Cloud & DevOps",
  "question": "Compare GCP, AWS and Azure across compute, storage, databases, networking, AI, DevOps and pricing.",
  "answer": "Compare by workload rather than brand. Compute: GCE/EC2/Azure VMs; containers: GKE/EKS/AKS; object storage: Cloud Storage/S3/Blob; managed relational: Cloud SQL/RDS/Azure SQL; networking: VPC/VPC/VNet; AI: Vertex AI/SageMaker/Azure AI services; CI/CD: Cloud Build, AWS Code services, Azure DevOps/GitHub. Evaluate region availability, service limits, egress, discounts, operational skills, compliance and actual benchmarked cost. No cloud is universally cheapest. Avoid claiming direct experience with all three.",
  "keywords": [
   "compute",
   "storage",
   "database",
   "VPC",
   "pricing"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q065",
  "companies": [
   10
  ],
  "topic": "Cloud & DevOps",
  "question": "Explain canary vs blue-green vs rolling deployments; how implement on Kubernetes or GCP?",
  "answer": "Canary gradually routes a small percentage of traffic to a new version, monitors error/latency metrics and increases or rolls back. Blue-green maintains parallel old/new environments and switches traffic, offering quick reversal at higher capacity cost. Rolling replaces instances progressively, with mixed-version compatibility required. Kubernetes can use separate Deployments with service mesh/ingress weighted routing; Cloud Run supports revision traffic splitting, Cloud Deploy can automate progressive rollout. Define SLO gates, smoke tests, rollback and backward-compatible migrations.",
  "keywords": [
   "canary",
   "traffic",
   "blue-green",
   "rolling",
   "rollback"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q066",
  "companies": [
   10,
   12,
   14
  ],
  "topic": "Spring Boot",
  "question": "Explain Spring caching, cache providers and @Cacheable, @CachePut, @CacheEvict.",
  "answer": "Spring Cache abstracts caching providers (e.g. local Caffeine, distributed Redis, Ehcache) via CacheManager. @Cacheable returns existing cached result or invokes and stores; @CachePut always invokes then updates cache; @CacheEvict removes entries (optionally allEntries). Enable via @EnableCaching; choose key including tenant where necessary, TTL, bounded size and invalidation after successful writes. Proxy-based self-invocation can bypass annotations; cache stampede and stale data need deliberate controls.",
  "keywords": [
   "CacheManager",
   "Cacheable",
   "CachePut",
   "CacheEvict",
   "TTL"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q067",
  "companies": [
   10,
   11,
   14
  ],
  "topic": "Microservices",
  "question": "How would you design an event-driven architecture and process huge data volumes?",
  "answer": "Define immutable domain events with IDs, versions and timestamps; publish via transactional outbox to Kafka/Pub/Sub/RabbitMQ according to retention, ordering, throughput and routing needs. Partition by business key, scale consumer groups, batch bounded work and use backpressure. Process idempotently, validate schema, track offsets and dead-letter unrecoverable events. Observe lag, throughput and processing time; size partitions and storage from measured workload. Events decouple producers but add eventual consistency, duplicates and troubleshooting complexity.",
  "keywords": [
   "partition",
   "outbox",
   "consumer group",
   "idempotency",
   "backpressure"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q068",
  "companies": [
   10,
   14
  ],
  "topic": "Kafka",
  "question": "What happens if a Kafka or Pub/Sub consumer fails during processing?",
  "answer": "Kafka group membership changes cause partition reassignment. With offsets committed after durable processing, a replacement resumes from the last committed position and may replay records; atomically dedupe by event ID/unique constraint. Avoid auto-committing before successful processing; tune poll and session settings. Retry transient failures with bounded backoff; dead-letter invalid records and plan replay. Pub/Sub instead uses acknowledgment deadlines/redelivery; ack after processing. Monitor lag, poison messages and rebalances.",
  "keywords": [
   "offset",
   "rebalance",
   "ack",
   "redelivery",
   "idempotent"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q069",
  "companies": [
   10,
   12
  ],
  "topic": "Security",
  "question": "How do you implement JWT resource server validation, refresh and secure token storage?",
  "answer": "Configure Spring Security OAuth2 Resource Server with trusted issuer/JWK source; validate signature, algorithm, exp/nbf, issuer, expected audience and claims; enforce scopes/roles and object access. Never store credentials in access-token payload or logs. A refresh token is longer-lived proof for the authorization server, rotate on use with reuse detection where supported, revoke on compromise. Store tokens securely (e.g. BFF with HttpOnly Secure SameSite cookie and CSRF defenses); avoid persistent browser token exposure. Access tokens do not need a database lookup per request, but revocation needs a design.",
  "keywords": [
   "issuer",
   "JWK",
   "audience",
   "rotation",
   "revocation"
  ],
  "code": "// Resource server configuration (with OAuth2 dependencies)\n@Bean SecurityFilterChain security(HttpSecurity http) throws Exception {\n return http.authorizeHttpRequests(a -> a\n   .requestMatchers(\"/actuator/health\").permitAll()\n   .anyRequest().authenticated())\n   .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))\n   .build();\n}\n// Configure issuer-uri and an audience validator.",
  "level": "Senior"
 },
 {
  "id": "q070",
  "companies": [
   10
  ],
  "topic": "Security",
  "question": "Explain Spring Security annotations: @EnableWebSecurity, @EnableMethodSecurity, @PreAuthorize, @PostAuthorize, @Secured, @RolesAllowed, @AuthenticationPrincipal.",
  "answer": "@EnableWebSecurity enables web security configuration (Boot often auto-configures); @EnableMethodSecurity activates method-level authorization. @PreAuthorize checks an expression before a call; @PostAuthorize checks after return and is unsafe for preventing side effects. @Secured and JSR-250 @RolesAllowed are role annotations requiring their respective method-security options. @AuthenticationPrincipal resolves the authenticated principal into a controller argument. Prefer explicit policies and test denied paths.",
  "keywords": [
   "method security",
   "PreAuthorize",
   "PostAuthorize",
   "Secured",
   "principal"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q071",
  "companies": [
   10
  ],
  "topic": "Microservices",
  "question": "How do you manage API versioning? Compare URI, query, header and media type strategies.",
  "answer": "URI /api/v1/orders is visible, easy to route/cache; query ?version=1 is flexible but needs clear defaults; custom header hides version from URL and needs cache Vary policy; media type versioning negotiates representation through Accept. Prefer backward-compatible additions, contract tests, deprecation/sunset communication and version only breaking contracts. Support coexistence temporarily, monitor usage and keep data/schema changes compatible.",
  "keywords": [
   "URI",
   "header",
   "media type",
   "compatibility",
   "deprecation"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q072",
  "companies": [
   10
  ],
  "topic": "Cloud & DevOps",
  "question": "How do you deploy microservices on GCP from commit to production?",
  "answer": "PR gates run tests, quality/security scans, build image and publish to Artifact Registry. Use Cloud Build/GitHub Actions, IaC, separate environments and least-privilege service accounts. Deploy stateless container to Cloud Run, Kubernetes workloads to GKE, or VM-oriented applications to Compute Engine. Cloud Deploy can manage progressive delivery and approvals; configure probes, rollout checks, logs/metrics, rollback and compatible schema evolution. Verify deployment via smoke tests and SLOs.",
  "keywords": [
   "Cloud Build",
   "Artifact Registry",
   "Cloud Run",
   "GKE",
   "Cloud Deploy"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q073",
  "companies": [
   11
  ],
  "topic": "Spring Boot",
  "question": "Explain Spring Boot startup internally, from main() to beans and server.",
  "answer": "SpringApplication.run determines application type, prepares Environment and property sources, creates ApplicationContext, applies initializers and registers sources. @SpringBootApplication combines configuration, component scan and auto-configuration; conditions select eligible configurations. During refresh BeanFactory post-processors register/modify definitions, singleton beans are instantiated and BeanPostProcessors apply lifecycle/proxy behavior. The web context creates/starts its embedded server during refresh; runners then execute and readiness follows. Use condition report and startup metrics to diagnose failures.",
  "keywords": [
   "SpringApplication",
   "Environment",
   "context",
   "auto-configuration",
   "BeanPostProcessor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q074",
  "companies": [
   11
  ],
  "topic": "Core Java",
  "question": "What is LinkedHashMap? Compare insertion order and access order with HashMap.",
  "answer": "LinkedHashMap extends HashMap with a linked encounter-order chain. Default insertion order preserves traversal by first insertion; updating an existing key generally does not alter insertion order. With accessOrder=true, accesses move entries to the end, useful for LRU. Average key lookup remains constant-time with extra link overhead. HashMap order is unspecified. Neither is inherently thread-safe.",
  "keywords": [
   "insertion order",
   "access order",
   "LRU",
   "HashMap"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q075",
  "companies": [
   11
  ],
  "topic": "Project & Leadership",
  "question": "Explain the business use case and responsibilities in your airline project (Sabre or equivalent).",
  "answer": "Do not claim Sabre if you did not work there. Frame your genuine airline/loyalty experience: domain goal (e.g., member account and loyalty transactions), gateway/controller integration, service and adapter ownership, data/event flow, testing, monitoring and release responsibilities. Describe one change, such as migrating from Zuul to Spring Cloud Gateway or integrating a carrier/program, with a challenge and verification. Separate your work from the entire team's work.",
  "keywords": [
   "business",
   "airline",
   "ownership",
   "gateway",
   "verification"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q076",
  "companies": [
   12
  ],
  "topic": "Coding",
  "question": "Print each character of every string in a list.",
  "answer": "Use flatMap to turn each String into a character stream. String.chars handles UTF-16 code units, whereas codePoints handles supplementary Unicode correctly. For standard English inputs either is fine; the example below uses code points and prints each separately. For grapheme clusters, special handling is needed.",
  "keywords": [
   "flatMap",
   "codePoints",
   "forEach",
   "Unicode"
  ],
  "code": "List<String> names=Arrays.asList(\"Java\",\"Spring\");\nnames.stream().flatMapToInt(String::codePoints)\n .forEach(cp -> System.out.println(new String(Character.toChars(cp))));",
  "level": "Coding"
 },
 {
  "id": "q077",
  "companies": [
   12
  ],
  "topic": "Coding",
  "question": "Find all duplicates in a list of integers using Java 8.",
  "answer": "Track counts via groupingBy(Function.identity(), counting()) then keep counts > 1. A LinkedHashMap supplier preserves first-encounter order if needed. An alternative sequential loop uses a seen set and a duplicates LinkedHashSet. O(n) expected time and O(k) space. Clarify if you need duplicate values once, or every repeated occurrence.",
  "keywords": [
   "groupingBy",
   "counting",
   "frequency",
   "filter"
  ],
  "code": "List<Integer> nums=Arrays.asList(1,2,1,3,2,2);\nMap<Integer,Long> counts=nums.stream().collect(Collectors.groupingBy(\n Function.identity(), LinkedHashMap::new, Collectors.counting()));\nList<Integer> duplicates=counts.entrySet().stream()\n .filter(e -> e.getValue()>1).map(Map.Entry::getKey).collect(Collectors.toList());",
  "level": "Coding"
 },
 {
  "id": "q078",
  "companies": [
   12
  ],
  "topic": "Spring Boot",
  "question": "What is the use of @Qualifier?",
  "answer": "@Qualifier narrows autowiring candidates when multiple beans implement a type. Example: inject @Qualifier(\"primaryDataSource\") DataSource dataSource in a constructor. @Primary provides the default candidate when unqualified. Qualifiers can be custom annotations and applied at injection point/bean; don't confuse names with profiles. Prefer constructor injection for explicit dependencies.",
  "keywords": [
   "autowire",
   "bean",
   "primary",
   "constructor"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q079",
  "companies": [
   12
  ],
  "topic": "JPA & Database",
  "question": "What is a composite key in JPA?",
  "answer": "A composite key is a primary key involving multiple columns. In JPA use @EmbeddedId with an @Embeddable key class or @IdClass with multiple @Id fields. Key classes should implement Serializable and consistent equals/hashCode according to persistence-provider requirements. Ensure key is stable and DB constraint exists; use @MapsId for derived identities where appropriate. Consider surrogate key plus unique business constraint if natural key is large/mutable.",
  "keywords": [
   "EmbeddedId",
   "IdClass",
   "Serializable",
   "equals",
   "primary key"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q080",
  "companies": [
   12
  ],
  "topic": "JPA & Database",
  "question": "Explain lazy and eager loading in Hibernate/JPA.",
  "answer": "Lazy loading defers retrieving relationships until accessed; eager requests associations as part of load but may use separate queries. JPA defaults generally to LAZY for to-many and EAGER for to-one; set fetch=FetchType.LAZY explicitly when suitable (provider support varies). Avoid N+1 using fetch join, EntityGraph or DTO projections; avoid LazyInitializationException by loading needed data within service transaction. Do not globally enable eager or extend sessions to hide query problems.",
  "keywords": [
   "FetchType",
   "LAZY",
   "EAGER",
   "N+1",
   "EntityGraph"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q081",
  "companies": [
   12
  ],
  "topic": "Core Java",
  "question": "Explain Singleton design pattern and safe implementation.",
  "answer": "Singleton ensures one instance per class-loader/process scope with controlled access. Prefer enum singleton in plain Java for simple thread safety/serialization, or static holder idiom for lazy initialization. Spring's singleton scope means one bean instance per container, not a globally unique object; keep it stateless or manage concurrency. Do not use singleton as distributed locking. Dependency injection often improves testability.",
  "keywords": [
   "enum",
   "instance",
   "thread safety",
   "container",
   "testability"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q082",
  "companies": [
   12,
   14
  ],
  "topic": "JVM & Performance",
  "question": "How do you improve API performance? How do pagination, indexing and caching work together?",
  "answer": "Measure p95/p99 latency and trace CPU, GC, network, downstream calls and DB plans. Reduce expensive queries/N+1, choose selective composite indexes aligned with filters/sort, use projection and pagination, batch requests, tune pools and use timeouts. Cache read-heavy stable data with TTL and invalidation. Pagination caps response size, indexes reduce row scanning and caching avoids repeated work; none replaces measurement. Load test and observe correctness/cost, not just mean latency.",
  "keywords": [
   "p95",
   "query plan",
   "index",
   "pagination",
   "cache"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q083",
  "companies": [
   12,
   14
  ],
  "topic": "JPA & Database",
  "question": "What is pagination? Which strategy is best for hundreds of thousands of records?",
  "answer": "Offset pagination uses LIMIT/OFFSET or Spring Data Pageable; simple random page navigation but deep offsets scan/skip more rows and changing data can create duplicates/gaps. Keyset/cursor pagination seeks after a stable unique ordered tuple, e.g. (created_at,id), with matching index and an opaque cursor. Use Slice when total counts are costly, cap page size, ensure deterministic sort and filter cursor scope. Keyset is preferred for large sequential datasets; snapshot semantics may be needed for exact traversal.",
  "keywords": [
   "offset",
   "keyset",
   "cursor",
   "index",
   "stable order"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q084",
  "companies": [
   12
  ],
  "topic": "Spring Boot",
  "question": "Which Spring annotations have you used in a project?",
  "answer": "Organize by responsibility: @SpringBootApplication bootstrap, @RestController/@RequestMapping/@GetMapping web, @Valid validation, @Service domain logic, @Repository persistence, @Entity/@Id data mapping, @Transactional transaction boundary, @Configuration/@Bean configuration, @Qualifier selection, @ControllerAdvice exception handling, @PreAuthorize access control and @SpringBootTest for integration tests. Give one concrete use and explain behavior, not just a list; mention only those used.",
  "keywords": [
   "RestController",
   "Service",
   "Transactional",
   "Bean",
   "SpringBootTest"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q085",
  "companies": [
   12,
   13
  ],
  "topic": "Core Java",
  "question": "Explain HashMap internals: hashing, collisions, resizing, treeification and multiple values for a key.",
  "answer": "HashMap hashes a key, spreads hash bits and indexes bucket using (capacity-1)&hash. Within a bin compare hash and equals. Collisions use linked nodes; Java 8+ may convert a heavily collided bin to a red-black tree (threshold 8 with table capacity at least 64; otherwise resize), and resize when threshold/load factor is exceeded. Keys must obey equals/hashCode and be stable. put with equal key replaces its value; use Map<K,List<V>>, Map<K,Set<V>> or multimap for multiple values. Not thread-safe.",
  "keywords": [
   "hashCode",
   "equals",
   "bucket",
   "tree",
   "resize"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q086",
  "companies": [
   12
  ],
  "topic": "Core Java",
  "question": "Difference between HashSet and HashMap.",
  "answer": "HashMap maps unique keys to arbitrary values and supports entry/key/value views. HashSet models unique elements backed by a HashMap with a dummy value, relying on equals/hashCode. Both offer average O(1) insert/contains for good hashing, no guaranteed iteration order and no thread safety. Choose set for membership, map for associated information; use LinkedHash variants if stable iteration is required.",
  "keywords": [
   "unique",
   "keys",
   "equals",
   "hashCode",
   "membership"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q087",
  "companies": [
   12
  ],
  "topic": "Concurrency",
  "question": "What is deadlock and how do you prevent/diagnose it?",
  "answer": "Deadlock occurs when threads cyclically wait for resources held by one another. For example thread A holds lock X and waits for Y while B holds Y and waits for X. Enforce consistent lock ordering, reduce nested locks, avoid remote calls while locked, and use timed tryLock with appropriate recovery. Diagnose using thread dumps/JFR and identify ownership cycles; resolving a symptom by restart does not fix cause.",
  "keywords": [
   "cycle",
   "lock order",
   "tryLock",
   "thread dump",
   "resource"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q088",
  "companies": [
   12
  ],
  "topic": "Kafka",
  "question": "What is a partition in Kafka and what are key components?",
  "answer": "A partition is an ordered append-only record log within a topic, replicated across brokers. Kafka ordering is within a partition, usually choose key for related records. Components include producers, brokers, topics/partitions, leaders/followers, consumers, groups and offsets; modern Kafka uses KRaft metadata/controller quorum. Consumer concurrency in a group is limited by partition count. Plan retention, replication, partition skew, schema compatibility and monitoring.",
  "keywords": [
   "partition",
   "offset",
   "leader",
   "consumer group",
   "KRaft"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q089",
  "companies": [
   12
  ],
  "topic": "Concurrency",
  "question": "What is ReentrantLock? Compare synchronized and ReentrantLock.",
  "answer": "ReentrantLock permits the owning thread to acquire the same lock repeatedly; unlock the matching number of times. It offers lockInterruptibly, timed tryLock, optional fairness and Conditions for multiple wait sets. Always lock then release in finally; fairness can reduce throughput. synchronized is simpler with automatic release and JVM monitor semantics. Prefer synchronized unless advanced lock capabilities are needed.",
  "keywords": [
   "reentrant",
   "tryLock",
   "Condition",
   "finally",
   "fairness"
  ],
  "code": "Lock lock = new ReentrantLock();\nlock.lock();\ntry { /* protected operation */ }\nfinally { lock.unlock(); }",
  "level": "Core"
 },
 {
  "id": "q090",
  "companies": [
   12
  ],
  "topic": "Concurrency",
  "question": "What are fail-fast, fail-safe and weakly consistent iterators?",
  "answer": "Fail-fast iterators (ArrayList/HashMap) may detect unsupported structural modifications and throw ConcurrentModificationException; best-effort only, not a thread-safety guarantee. \"Fail-safe\" is informal: CopyOnWriteArrayList uses snapshot iteration; ConcurrentHashMap is weakly consistent and may reflect some concurrent updates. Choose collection semantics intentionally, and use Iterator.remove only where supported.",
  "keywords": [
   "fail-fast",
   "snapshot",
   "weakly consistent",
   "iterator",
   "structural"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q091",
  "companies": [
   12,
   13
  ],
  "topic": "Cloud & DevOps",
  "question": "How does CI/CD work and how do you coordinate releases across independent GitHub repos?",
  "answer": "On PR, run compilation, unit/integration tests, quality checks, SCA/SAST and review. Version shared libraries semantically, publish immutable Maven/Gradle artifacts to a registry, pin dependencies, automate upgrade PRs with Dependabot/Renovate and test consumers through contract tests. GitHub Actions reusable workflows standardize builds; use release tags, BOM/platform versions, compatibility matrices and staging approvals. Avoid tightly synchronized releases where versioned interfaces can evolve independently; rollback with previous artifact.",
  "keywords": [
   "CI/CD",
   "SemVer",
   "artifact",
   "Dependabot",
   "contract test"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q092",
  "companies": [
   12
  ],
  "topic": "Security",
  "question": "How do you handle vulnerability remediation and authenticate cached data?",
  "answer": "Continuously scan dependencies, images and code; triage by exploitability, business impact, exposure and vendor fix. Upgrade supported versions, test and deploy, document mitigation/exception with expiry, rotate affected secrets and verify scans. For caches, secure transport and ACLs, namespace tenant keys, avoid caching sensitive credentials unnecessarily, validate authorization before every cache lookup/use, evict on permission changes and protect cache from poisoning. A cached object is not proof of authorization; validate source/integrity where needed.",
  "keywords": [
   "SCA",
   "patch",
   "least privilege",
   "tenant",
   "authorization"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q093",
  "companies": [
   13
  ],
  "topic": "Kafka",
  "question": "Design a fault-tolerant Kafka-to-database Spring Boot pipeline with validation, transformation and idempotency.",
  "answer": "Consume JSON via @KafkaListener, deserialize/validate DTO schema and domain rules, transform, and write database transaction with unique event_id/dedupe marker plus business data. Commit offset only after success; duplicate event ID returns success without reapplying. Configure bounded retries/backoff and DLT for permanent failures, metrics/lag, manual recovery and schema compatibility. Use transactional outbox if emitting new events. Kafka transactions alone do not atomically commit arbitrary SQL and Kafka offsets; idempotent DB operations handle that gap.",
  "keywords": [
   "KafkaListener",
   "validation",
   "transaction",
   "unique",
   "offset"
  ],
  "code": "// Illustrative structure; repository methods need implementation.\n@KafkaListener(topics=\"account-events\", groupId=\"accounts\")\npublic void listen(Event event) {\n  processor.apply(event); // returns after DB commit\n}\n// Separate proxied service\n@Transactional\npublic void apply(Event event) {\n  if (!dedupeRepository.insertIfAbsent(event.id())) return;\n  validate(event);\n  repository.save(transform(event));\n}",
  "level": "Senior"
 },
 {
  "id": "q094",
  "companies": [
   13
  ],
  "topic": "System Design",
  "question": "Design a distributed token bucket rate limiter across service instances.",
  "answer": "Token bucket has capacity B, refill rate r tokens/sec and per-request cost. Store token count and last refill per identity/route in shared Redis; execute atomic Lua logic using server time: refill min(B, current + elapsed*r), deduct only when enough tokens, set TTL and return remaining/retry time. Apply before costly work at gateway, enforce authenticated identity, return 429 with Retry-After, and choose fail-open/closed per endpoint risk. Consider hot keys, clock consistency, regional limits and load test burst and sustained rates.",
  "keywords": [
   "token bucket",
   "Redis",
   "atomic",
   "refill",
   "429"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q095",
  "companies": [
   13
  ],
  "topic": "JPA & Database",
  "question": "How do you handle high-concurrency updates? Explain optimistic locking with @Version.",
  "answer": "Use @Version on a managed entity; ORM includes previous version in UPDATE WHERE clause and increments version on success. If another transaction modified it, no row is updated and an optimistic-lock exception is raised (typically at flush/commit). Retry only a fresh transaction with bounded attempts if business-safe, or return 409 for user reconciliation. For heavily contended invariants consider pessimistic locks, atomic SQL operations, isolation and uniqueness constraints. Avoid long transactions/deadlocks.",
  "keywords": [
   "Version",
   "optimistic",
   "UPDATE",
   "conflict",
   "pessimistic"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q096",
  "companies": [
   13
  ],
  "topic": "JPA & Database",
  "question": "How do you implement soft delete in Hibernate? What happens on delete()?",
  "answer": "A normal entity remove marks it removed in persistence context and generally issues SQL DELETE at flush, subject to cascades, constraints and mapping behavior. For soft delete add deleted flag/timestamp, enforce filtered reads and unique-key behavior, index active rows, audit and retention/purge policy. Hibernate supports soft-delete mappings in supported versions; older approaches use @SQLDelete with a consistent filter/restriction, carefully testing bulk/native queries and associations. Soft delete is not physical erasure or authorization.",
  "keywords": [
   "remove",
   "flush",
   "deleted",
   "filter",
   "retention"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q097",
  "companies": [
   13,
   14
  ],
  "topic": "System Design",
  "question": "How would you migrate a large legacy airline monolith to microservices?",
  "answer": "Map domain boundaries, business criticality, data coupling and change frequency; measure current SLAs. Stabilize tests/observability and create a modular architecture. Use Strangler Fig: route selected capabilities via gateway to new services, apply anti-corruption adapter around legacy contracts, run parallel/small cohort, then gradually retire old paths. Give each service data ownership; migrate schema using expand/contract, CDC/outbox if needed and reconcile data. Avoid a big bang, manage dual-write risks, feature switches, rollback and team ownership.",
  "keywords": [
   "strangler",
   "bounded context",
   "adapter",
   "CDC",
   "rollback"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q098",
  "companies": [
   14
  ],
  "topic": "System Design",
  "question": "Which airline services would you migrate first and why?",
  "answer": "Select low-coupling, high-change capabilities that provide measurable benefit and manageable risk: notifications, read-only loyalty/member lookup, partner/channel adapters, or search before critical booking/payment/ledger writes. Use context maps, dependency graph, volume/latency and failure blast radius. Preserve booking correctness and integration contracts, gradually switch traffic, shadow compare results and monitor. The right priority depends on actual coupling, not a generic service list.",
  "keywords": [
   "coupling",
   "notification",
   "adapter",
   "booking",
   "risk"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q099",
  "companies": [
   14
  ],
  "topic": "Cloud & DevOps",
  "question": "AWS monthly cost doubled. How would you investigate and optimize infrastructure?",
  "answer": "Start with Cost Explorer / Cost and Usage data by account, tag, service, region and date; compare spend and utilization against traffic and deployments. Check EC2/ECS scaling, unattached EBS/snapshots, NAT/egress, logs retention, database size/IO, S3 requests and anomalous spend. Right-size from utilization, lifecycle storage/logs, remove verified unused resources, tune autoscaling; consider Savings Plans only for proven steady usage. Set budgets/alerts and tag ownership. Validate performance/reliability after changes; avoid deleting resources blindly.",
  "keywords": [
   "Cost Explorer",
   "tag",
   "utilization",
   "egress",
   "budget"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q100",
  "companies": [
   14
  ],
  "topic": "System Design",
  "question": "Design Cart Service for large-scale e-commerce: what non-functional requirements matter?",
  "answer": "Specify SLOs for p95 latency, availability, peak throughput and durability; estimate traffic and cart size. API gateway/auth, stateless cart instances, partition cart store by user/cart ID, versioned updates/optimistic concurrency, TTL for anonymous carts, idempotent operations and caching. Cart is not authoritative inventory or pricing; revalidate checkout, isolate dependencies and plan fallback. Design privacy/access controls, observability, load testing, backup and disaster recovery. Define consistency (read-your-write) and merge semantics for concurrent devices.",
  "keywords": [
   "SLO",
   "partition",
   "TTL",
   "concurrency",
   "checkout"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q101",
  "companies": [
   14
  ],
  "topic": "JVM & Performance",
  "question": "Database queries became slow. How would you find root cause and optimize performance?",
  "answer": "Use traces and metrics to narrow to DB vs app, compare query fingerprints and execution plans (EXPLAIN/ANALYZE carefully), row estimates, indexes, locks, disk IO, CPU and pool wait. Check recent deploy/schema/data growth and N+1. Add appropriate indexes or rewrite joins/predicates, select only needed columns, batch and paginate; verify query plan and write overhead. Use safe rollout and measure p95/p99 under load. Do not add indexes blindly or execute costly analysis on production without guardrails.",
  "keywords": [
   "trace",
   "EXPLAIN",
   "index",
   "locks",
   "N+1"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q102",
  "companies": [
   14
  ],
  "topic": "JVM & Performance",
  "question": "Recommend multilayer caching at UI, API, application and database layers.",
  "answer": "UI caches immutable assets with versioned URLs and uses appropriate private/public Cache-Control. CDN/API layer caches public safe GETs with correct keys, Vary, TTL and invalidation; never share private responses across users. Application layer uses local Caffeine or shared Redis for expensive read-heavy data, cache-aside plus TTL/jitter and post-commit invalidation. DB buffer cache/indexes/materialized views operate below the app layer. Track hit ratio, staleness, stampede and eviction; protect authorization and avoid caching rapidly changing balances unless semantics permit.",
  "keywords": [
   "cache-aside",
   "TTL",
   "CDN",
   "invalidation",
   "tenant"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q103",
  "companies": [
   14
  ],
  "topic": "System Design",
  "question": "Payment service unavailable: ensure resilience without impacting overall application.",
  "answer": "Apply bounded timeouts/circuit breaker/bulkhead; show honest pending/failure state rather than falsely report success. For asynchronous checkout, persist order/payment intent with outbox and idempotency key, queue command, retry transient faults with jitter and reconcile provider state before retry when outcomes are unknown. Saga handles inventory compensation or expiry. Alert on backlog and provide status polling/customer communication; payment operations must not be duplicated or silently discarded.",
  "keywords": [
   "pending",
   "circuit breaker",
   "outbox",
   "idempotency",
   "Saga"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q104",
  "companies": [
   14
  ],
  "topic": "System Design",
  "question": "How do you prevent duplicate payment requests using idempotency?",
  "answer": "Require a client-generated idempotency key scoped to user/merchant/operation. Atomically insert a unique key with payload hash and processing state before charging; duplicates with same payload return stored result or pending, mismatch returns 409. Forward the same key to payment provider, persist its reference, and reconcile unknown timeouts before retry. Use durable DB uniqueness, state machine, retention policy and concurrency tests. This aims for one business effect even with retries, not guaranteed distributed exactly-once messaging.",
  "keywords": [
   "idempotency key",
   "unique",
   "payload hash",
   "pending",
   "reconciliation"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q105",
  "companies": [
   14
  ],
  "topic": "Project & Leadership",
  "question": "How do you present a business-critical architecture proposal to senior management?",
  "answer": "Identify business objectives, stakeholders, constraints, current pain and measurable success criteria. Present high-level option diagrams, decision drivers (cost, risk, delivery, operability), alternatives and trade-offs, including no-change option. Propose incremental roadmap, dependencies, owners, migration/rollback and security/compliance risks. Give estimate ranges and assumptions, decision asks and checkpoints. Use an ADR for technical detail and avoid overstating benefits.",
  "keywords": [
   "requirements",
   "options",
   "trade-off",
   "roadmap",
   "risk"
  ],
  "code": "",
  "level": "Core"
 },
 {
  "id": "q106",
  "companies": [
   14
  ],
  "topic": "JPA & Database",
  "question": "Plan migration from Oracle to Amazon Aurora.",
  "answer": "Aurora supports MySQL/PostgreSQL-compatible engines, not Oracle compatibility; assess PL/SQL, packages, data types, sequences, transaction semantics and SQL conversion. Use schema conversion assessment/tools, convert code, test workload and performance, provision encrypted target and backups. Initial bulk load plus change data capture (AWS DMS where supported), reconcile row counts/checksums/business totals and lag. Freeze writes or controlled switchover at cutover, update connection endpoints, run smoke tests. Plan rollback with reverse sync or controlled write policy (not simply pointing back after new writes); monitor and tune.",
  "keywords": [
   "schema conversion",
   "DMS",
   "CDC",
   "validation",
   "cutover"
  ],
  "code": "",
  "level": "Senior"
 },
 {
  "id": "q107",
  "companies": [
   14
  ],
  "topic": "System Design",
  "question": "Design a real-time weather monitoring system for web, desktop and mobile subscribers.",
  "answer": "Sensor devices publish authenticated measurements (MQTT/HTTPS) to an ingestion layer; validate, timestamp, dedupe and partition events by sensor/region in Kafka or managed Pub/Sub. Stream processors compute latest state, thresholds and aggregates; time-series storage holds history and cache serves snapshots. Use publish-subscribe/Observer pattern, push changes to authenticated subscribers via WebSocket or SSE for web, and mobile push for background alerts. Handle reconnect with sequence IDs/snapshot, backpressure/coalescing, late events, device security, observability and autoscaling.",
  "keywords": [
   "pub-sub",
   "stream",
   "WebSocket",
   "SSE",
   "time series"
  ],
  "code": "",
  "level": "Senior"
 }
];
