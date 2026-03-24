

how mongodb stores the data 
is it the json or javascript object 

bson 
binary json 
format data 



🔥 How MongoDB Stores Data Internally — In Depth (Pro Level)

MongoDB never stores data as JSON.
It stores everything in BSON (Binary JSON) — a binary-encoded, type-rich, index-friendly representation.

🧩 1. Why BSON instead of JSON?

JSON is:

Text-based

No strong types (numbers, dates)

Slow to parse

Not byte-aligned → slow for disk reads

BSON solves this by being binary + typed + optimized for scanning.

🧬 2. BSON Structure — How a Document Looks on Disk

A BSON document is stored like:

<total_size_in_bytes>
<field_1_type>
<field_1_name>
<field_1_value>
<field_2_type>
<field_2_name>
<field_2_value>
...
<0x00 terminator byte>

Key Points:

BSON stores field types (int32, double, bool, datetime, objectId, binary)

Field order is preserved

Everything is byte-aligned, making it extremely fast on disk

🔥 3. Actual Types Stored in BSON

JSON only stores:

string

number

boolean

array

object

null

BSON adds many types:

int32, int64

double

decimal128

Date

Timestamp

ObjectId

Binary

Regular Expressions

MinKey / MaxKey

Undefined (legacy)

Embedded documents

Arrays

This is extremely powerful for indexing and querying.

🧱 4. How Data is Stored in MongoDB Files (WiredTiger)

MongoDB uses the WiredTiger storage engine.

It stores data in multiple files:

collection-*.wt → actual BSON documents

index-*.wt → B-Tree structures for indexes

WiredTiger.wt → metadata

journal/ → write-ahead log

BSON → Stored Inside Pages (4 KB or 8 KB blocks)

WiredTiger divides storage into pages

Each page stores many BSON documents

Indexed using a B-Tree structure

Important: All pages are compressed → Snappy / Zstd / LZ4.

🚀 5. Why BSON Helps in Performance
✔ Fast traversal

Because the size is stored at the beginning, MongoDB can skip entire documents in memory or disk.

✔ Faster disk reading

Binary data is aligned properly → fewer disk reads.

✔ Index-friendly

ObjectId, Date, int64 are natively supported → indexing cost reduces drastically.

✔ Document nesting supported

BSON supports embedded docs efficiently:

user: {
   address: {
      city: "Delhi",
      pin: 110001
   }
}


JSON would require reparsing; BSON reads it as a nested binary document.

🔥 6. How MongoDB Writes Data

Write workflow:

Client sends JSON

MongoDB driver converts JSON → BSON

BSON is stored in WiredTiger memory

A write-ahead log (journal) entry is created

Data is written to .wt files asynchronously

Pages are compressed and flushed to disk periodically

🛠 7. Important: JSON vs BSON vs Extended JSON
Format	Purpose
JSON	Client readable data
BSON	Internal storage format
Extended JSON	JSON version of BSON types (e.g., ObjectId("..."))
🔥 8. Why MongoDB Didn’t Store Pure JSON

Because pure JSON cannot store:

Binary data

Efficient integers

64-bit timestamps

ObjectId

Fast skip scanning

Database indexing types

JSON is for humans.
BSON is for machines.

🧨 9. Interview-Level Summary

Say this to impress any interviewer:

“MongoDB stores data in BSON—Binary JSON. It’s a binary-encoded, typed, and index-optimized format. BSON embeds types like int32, int64, ObjectId, Binary, and Date, making both storage and indexing far more efficient than plain JSON. Internally MongoDB uses the WiredTiger engine where BSON documents are stored inside compressed pages and indexed with B-Trees. JSON is only the transport format; BSON is the actual storage format.”

They will be stunned.


