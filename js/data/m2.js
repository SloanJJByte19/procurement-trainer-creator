{
const { at, text, paper, person, shop, box, truck, bracket, plane, arrow, tick, cross, label } = Art;
const FAR = 'https://www.acquisition.gov/far/';

LESSONS.push({
  id: 'm2-l1', module: 2, t: 'From need to RFQ', mins: 12, exTopic: ['rfq', 'requisition'],
  scenes: [
    { alt: 'Parts flowing toward an airplane', say: 'Airplanes are built from a huge number of parts, and many come from outside suppliers. Procurement is the team that buys them.',
      art: at(300, 90, plane(), .1, 'left') + at(60, 60, bracket(), .6) + at(80, 180, box(), 1) + at(200, 150, arrow(90), 1.6, 'fade') + at(320, 320, label('Procurement keeps parts coming', 380), 2.2) },
    { alt: 'A planner noticing that 40 brackets are needed by May 25', say: 'It starts with a need. A planner sees that the assembly line must have 40 brackets by May 25.',
      art: at(130, 110, person('#5d8a77', 'Planner'), .1) + at(270, 90, `<rect width="300" height="170" fill="#fbfaf4"/>` + text(150, 48, 'Needed by May 25', 26, '#17261e') + `<g transform="translate(60 70)">${bracket()}</g>` + text(215, 128, 'x 40', 44, '#d8452b'), .8) },
    { alt: 'A purchase requisition with four lines', say: 'Someone writes a purchase requisition. It is an internal request that says what, how many, by when, and which budget pays.',
      art: at(200, 50, paper('Requisition', ['What: bracket', 'How many: 40', 'When: May 25', 'Budget: 7741'], 240, 190), .1) + at(320, 310, label('Stays inside the company', 320), 1.6) },
    { alt: 'An approver checking the requisition', say: 'An approver checks it. A requisition is not an order, so nothing has been bought yet.',
      art: at(130, 100, person('#b08a3c', 'Approver'), .1) + at(280, 60, paper('Requisition', ['-', '-', '-', '-'], 170, 180), .4) + at(420, 220, tick(32), 1.6, 'pop') + at(545, 130, text(0, 0, 'Approved', 26) + text(0, 34, 'Not bought', 26, '#c9cf4e'), 2.4) },
    { alt: 'A buyer choosing three approved suppliers from five', say: 'Now the buyer steps in. In aerospace, buyers normally choose from suppliers already approved for that kind of part.',
      art: at(90, 120, person('#d8452b', 'Buyer'), .1) + [0, 1, 2].map(i => at(200 + i * 145, 60, shop('', '#8ea39a'), .5 + i * .3) + at(260 + i * 145, 175, tick(18), 1.6 + i * .3, 'pop')).join('') + at(405, 280, label('Approved for machined brackets', 380), 2.8) },
    { alt: 'Identical RFQs going to three suppliers', say: 'The buyer sends each one the same request for quotation, or RFQ. Same part, same quantity and same date keeps the comparison fair.',
      art: at(30, 90, paper('RFQ', ['BRK-2040', '40 each', 'May 25'], 140, 160), .1) + [0, 1, 2].map(i => at(200, 70 + i * 100, arrow(200), .8 + i * .3, 'fade') + at(430, 20 + i * 108, shop('', '#8ea39a'), 1 + i * .3)).join('') },
    { alt: 'The first half of the buying cycle', say: 'So the order is need, requisition, approval, then RFQ. Next, the suppliers answer with quotes.',
      art: ['Need', 'Requisition', 'Approval', 'RFQ'].map((s, i) => at(320, 60 + i * 66, label(s, 220, i === 3 ? '#d8452b' : '#c9cf4e', i === 3 ? '#fff' : '#17332a'), .3 + i * .6)).join('') + at(520, 180, text(0, 0, 'Quotes next', 24), 3) }
  ],
  extra: { id: 'fB4n1ID_Ml0', t: "What's an RFI, RFQ, and RFP", by: 'World of Procurement', len: '6:57' },
  visuals: [
    { type: 'flow', title: 'The whole cycle on one page', key: ['Inside the company', 'Involves the supplier'], cap: 'Seven steps from "we need it" to "it is paid for." This module covers all of them.',
      steps: [{ t: 'Need', who: 'Planning' }, { t: 'Requisition', who: 'Requester' }, { t: 'RFQ', who: 'Buyer', out: 1 }, { t: 'Quote', who: 'Supplier', out: 1 }, { t: 'Purchase order', who: 'Buyer', out: 1 }, { t: 'Delivery', who: 'Supplier, receiving', out: 1 }, { t: 'Payment', who: 'Accounts payable', out: 1 }] },
    { type: 'doc', title: 'Inside a purchase requisition', head: 'Purchase requisition PR-1187', cap: 'If one of these lines is vague, the buyer has to stop and ask.', rows: [
      { k: 'Part', v: 'BRK-2040 Rev C', n: 'The exact part number and revision. A revision is the version of the drawing, and the wrong one may not fit.' },
      { k: 'Quantity', v: '40 each', n: 'A number and a unit. "Each," "box" and "foot" are very different orders.' },
      { k: 'Need by', v: 'May 25', n: 'The date it must be in the building. It tells the buyer which suppliers are fast enough.' },
      { k: 'Charge code', v: '7741-A', n: 'Which budget pays. Without it, approval usually stalls.' },
      { k: 'Quality needs', v: 'Certificate of conformance', n: 'Paperwork the supplier must send with the parts. You will see one in Lesson 3.' }] },
    { type: 'split', title: 'Three documents people mix up', cap: 'Ask who reads it and what it does. That tells you which one you are holding.', cols: [
      { t: 'Requisition', big: 'Please buy this', p: 'Goes to your own approver and buyer.' }, { t: 'RFQ', big: 'What would it cost?', p: 'Goes to suppliers. Nobody has promised anything yet.' }, { t: 'Purchase order', big: 'We are buying it', p: 'Goes to the supplier you picked.' }] },
    { type: 'tree', title: 'RFI, RFQ or RFP?', ask: 'What do you need from suppliers?', cap: 'A bracket with a finished drawing calls for an RFQ. You already know exactly what you want.', arms: [
      { if: 'To learn what exists', then: 'RFI', p: 'Request for information' }, { if: 'A price for a known item', then: 'RFQ', p: 'Request for quotation' }, { if: 'Ideas for solving a problem', then: 'RFP', p: 'Request for proposal' }] },
    { type: 'doc', title: 'What goes in an RFQ', head: 'Request for quotation RFQ-2209', cap: 'Every supplier gets the same package and the same deadline.', rows: [
      { k: 'Part and drawing', v: 'BRK-2040 Rev C', n: 'Suppliers price what the drawing says. Send the current revision.' },
      { k: 'Quantity', v: '40 each', n: 'Quantity changes the price. Many buyers also ask for prices at higher quantities.' },
      { k: 'Delivery', v: 'Dock 4 by May 25', n: 'Where and when. Ask suppliers to state their lead time, which is the time from order to delivery.' },
      { k: 'Terms', v: 'Net 30, see attachment', n: 'The business rules of the deal. Net 30 means payment is due in 30 days.' },
      { k: 'Reply by', v: 'April 3', n: 'One deadline for everyone. It keeps the process fair and moving.' }] }
  ],
  exercises: [
    { type: 'order', t: 'Put the buying cycle in order', how: 'Drag by the dots, or use the arrows.', win: 'Every purchase in this course follows this path.', items: [
      { t: 'Planner spots a need', why: 'No need, no purchase.', hint: 'What has to happen before anyone writes anything down?' },
      { t: 'Requisition is written and approved', why: 'Internal permission comes first.', hint: 'This is internal permission. It comes before suppliers are involved.' },
      { t: 'RFQ goes to suppliers', why: 'You ask for prices once buying is approved.', hint: 'You need approval first, and you need this before any prices exist.' },
      { t: 'Quotes are compared', why: 'Quotes answer the RFQ.', hint: 'Quotes are the reply to something the buyer sent.' },
      { t: 'Purchase order is issued', why: 'You order from the supplier you picked.', hint: 'You can only order after picking a supplier.' },
      { t: 'Parts arrive and are checked', why: 'Count and inspect before you pay.', hint: 'Parts ship because of an order, and get checked before payment.' },
      { t: 'Invoice is matched and paid', why: 'Payment closes the loop.', hint: 'Pay only for what was ordered and received.' }] },
    { type: 'inspect', t: 'Fix a bad requisition', how: 'Four lines would stop a buyer cold. Tap each one and fix it.', head: 'Purchase requisition PR-1187', win: 'A buyer can now send this out without a single phone call.', rows: [
      { k: 'Requested by', v: 'D. Okafor, Assembly', fine: 'It names a person and a team, so the buyer knows who to ask.' },
      { k: 'Part', v: 'Bracket, the usual one', ask: 'What should it say?', fixes: [
        { t: 'BRK-2040 Rev C', ok: 1, why: 'Part number plus revision leaves no room for guessing.' }, { t: 'Aluminum bracket', why: 'There could be hundreds of aluminum brackets. Use the part number and revision.' }, { t: 'BRK-2040', why: 'Close, but the revision is missing. An older version may not fit.' }] },
      { k: 'Quantity', v: 'About 40', ask: 'What should it say?', fixes: [
        { t: '40 each', ok: 1, why: 'A firm number and a unit can be priced.' }, { t: '40 to 50', why: 'Suppliers cannot price a range. Pick a number.' }, { t: 'Enough for the job', why: 'The supplier does not know the job. Give a number and a unit.' }] },
      { k: 'Need by', v: 'ASAP', ask: 'What should it say?', fixes: [
        { t: 'May 25', ok: 1, why: 'A real date tells the buyer which suppliers are fast enough.' }, { t: 'Urgent', why: 'Urgent is a feeling, not a date.' }, { t: 'Soon as supplier can', why: 'That lets the supplier decide. The production schedule should.' }] },
      { k: 'Deliver to', v: 'Dock 4', fine: 'It is a specific place. The supplier can ship to it.' },
      { k: 'Charge code', v: '(blank)', ask: 'What should happen?', fixes: [
        { t: 'Get the code from the requester: 7741-A', ok: 1, why: 'The requester owns the budget, so they supply the code.' }, { t: 'Use the code from the last order', why: 'That could charge the wrong budget. Ask instead of guessing.' }, { t: 'Leave it for accounting', why: 'Approval is normally tied to a budget, so it needs a code now.' }] },
      { k: 'Quality needs', v: 'Certificate of conformance', fine: 'This is clear, and suppliers need to know it before they quote.' }] }
  ],
  quiz: [
    { topic: 'requisition', q: 'What does a purchase requisition do?', a: [
      { t: 'Asks your own company for permission to buy', ok: 1, why: 'It is internal. It starts the process but buys nothing.' }, { t: 'Orders parts from a supplier', why: 'That is a purchase order. A requisition never commits you to a supplier.' }, { t: 'Asks suppliers for prices', why: 'That is an RFQ. It comes after the requisition is approved.' }] },
    { topic: 'requisition', q: 'A requisition says "need by: ASAP." What is your best move?', a: [
      { t: 'Ask the requester for a real date', ok: 1, why: 'The date decides which suppliers can work. One quick question saves days.' }, { t: 'Pay extra for the fastest shipping', why: 'You might spend money for nothing. Find out the real date first.' }, { t: 'Send the RFQ and let suppliers pick a date', why: 'Suppliers would quote different dates, so you could not compare them fairly.' }] },
    { topic: 'rfq', q: 'Why give every supplier the same RFQ details?', a: [
      { t: 'So the quotes can be compared fairly', ok: 1, why: 'If the inputs match, the differences in price and delivery mean something.' }, { t: 'So every supplier quotes the same price', why: 'You want different prices. You need them based on the same request.' }, { t: 'So you can skip checking the quotes', why: 'You still check. Suppliers can misread a request or quote the wrong revision.' }] },
    { topic: 'rfq', q: 'You have a finished drawing and want price and delivery. Which do you send?', a: [
      { t: 'RFQ', ok: 1, why: 'You know exactly what you need, so you only need a quotation.' }, { t: 'RFI', why: 'An RFI is for learning what is out there. You already know.' }, { t: 'RFP', why: 'An RFP asks suppliers to propose a solution. Your drawing already is the solution.' }] },
    { topic: 'requisition', q: 'A coworker says, "The requisition is approved, so the supplier can start." What do you say?', a: [
      { t: 'Not yet, they need a purchase order first', ok: 1, why: 'Approval only lets the buyer start. The PO is what tells a supplier to go.' }, { t: 'Yes, approval is enough', why: 'Approval is internal. The supplier has nothing in hand that commits you to pay.' }, { t: 'Yes, as long as they sent a quote', why: 'A quote gives you a price. Work should wait for the PO.' }] }
  ],
  say: 'I confirm the part number, revision, quantity, need date and budget before I ask suppliers for prices.'
});

LESSONS.push({
  id: 'm2-l2', module: 2, t: 'From quotes to PO', mins: 13, exTopic: ['po', 'po'],
  scenes: [
    { alt: 'Three quotes landing on a desk', say: 'Three suppliers answer your RFQ. Each quote gives a price, a lead time and conditions.',
      art: ['Kestrel', 'Blue Vale', 'Harlan'].map((n, i) => at(50 + i * 190, 60, paper(n, [['$182 each', '5 weeks'], ['$164 each', '8 weeks'], ['$171 each', '6 weeks']][i], 160, 170), .2 + i * .5)).join('') },
    { alt: 'Unit price growing once tooling and freight are added', say: 'The lowest unit price can fool you. Tooling and freight can make the cheapest part cost the most.',
      art: at(60, 90, text(0, 0, 'Blue Vale parts', 24, '#fff', 'start') + `<rect y="14" width="370" height="42" fill="#c9cf4e"/>` + text(14, 43, '$6,560', 26, '#17332a', 'start'), .2, 'left') + at(430, 104, `<rect width="51" height="42" fill="#d8452b"/>` + text(26, 72, '+ tooling', 22), 1.4) + at(481, 104, `<rect width="15" height="42" fill="#f0f1ea"/>` + text(70, 28, '+ freight', 22), 2) + at(60, 250, text(0, 0, 'Real total: $7,720', 40, '#fff', 'start'), 2.8) },
    { alt: 'Quote checked against the need for revision, date and total', say: 'Check three things against the need: right revision, right date and total cost. Kestrel Ridge passes all three.',
      art: at(40, 80, paper('Kestrel', ['Rev C', '5 weeks', '$7,400'], 170, 170), .1) + [['Right revision', 1], ['Arrives in time', 1.8], ['Best valid total', 2.6]].map(([s, d], i) => at(290, 115 + i * 62, tick(22) + text(40, 9, s, 28, '#fff', 'start'), d)).join('') },
    { alt: 'A purchase order with key lines', say: 'Now you write the purchase order, or PO. It repeats the deal exactly: part, quantity, price, date, place and terms.',
      art: at(60, 40, paper('Purchase order', ['BRK-2040 Rev C', '40 each', '$182.00', 'May 11', 'Dock 4, Net 30'], 230, 220), .1) + at(350, 140, arrow(100), 1.6, 'fade') + at(480, 90, shop('Kestrel Ridge'), 2) },
    { alt: 'Supplier accepting a purchase order, forming a contract', say: 'The supplier accepts, often by sending an acknowledgment. Read it, because the date or price might not match your PO.',
      art: at(40, 90, paper('PO', ['May 11', '$182'], 150, 140), .1) + at(290, 160, text(0, 0, '=', 60, '#c9cf4e'), 1.8, 'fade') + at(380, 90, paper('Accepted', ['May 11', '$182'], 170, 140, '#4f7d69'), .8) + at(560, 240, tick(30), 2.6, 'pop') },
    { alt: 'A phone call crossed out and a written change approved', say: 'Plans change, and the PO has to change with them. Do it in writing through the buyer, never by a casual phone call.',
      art: at(170, 90, person('#5d8a77', 'Quick call'), .1) + at(240, 100, cross(28), 1, 'pop') + at(380, 60, paper('PO change 1', ['Qty: 40', 'now: 50'], 180, 160), 1.6) + at(570, 220, tick(28), 2.6, 'pop') }
  ],
  extra: { id: '2mDpe8RpcPA', t: 'What is a Purchase Order and How Does It Work?', by: 'The Bookkeeping Channel', len: '1:57' },
  visuals: [
    { type: 'doc', title: 'How to read a quote', head: 'Quote from Kestrel Ridge Machining', cap: 'Read past the price. The conditions are where surprises hide.', rows: [
      { k: 'Part quoted', v: 'BRK-2040 Rev C', n: 'Check it against your RFQ first. A great price on the wrong revision is worthless.' }, { k: 'Unit price', v: '$182.00', n: 'Price for one. Multiply by quantity, then add the extras below.' }, { k: 'Extras', v: 'Freight $120', n: 'Look for freight, tooling, setup and minimum order charges.' }, { k: 'Lead time', v: '5 weeks', n: 'Time from order to delivery. Count forward and compare with your need date.' }, { k: 'Good until', v: 'April 30', n: 'After this date the supplier can change the price. Order before then or ask for an extension.' }] },
    { type: 'bars', title: 'Lowest unit price, highest total', cap: 'You need Rev C within 7 weeks. Kestrel Ridge has the highest unit price, yet it is the only quote that works.', rows: [
      { t: 'Kestrel Ridge, $182 each', win: 1, note: 'Rev C, 5 weeks. Meets everything.', parts: [['Parts', 7280], ['Tooling', 0], ['Freight', 120]] }, { t: 'Harlan Aeroform, $171 each', note: 'Quoted Rev B. Wrong version.', parts: [['Parts', 6840], ['Tooling', 0], ['Freight', 140]] }, { t: 'Blue Vale Metals, $164 each', note: 'Rev C, 8 weeks. One week late.', parts: [['Parts', 6560], ['Tooling', 900], ['Freight', 260]] }] },
    { type: 'doc', title: 'Inside a purchase order', head: 'Purchase order PO-5521', cap: 'Receiving and accounts payable will both check their work against this page.', rows: [
      { k: 'PO number', v: 'PO-5521', n: 'The ID everyone quotes. It should appear on the packing slip and the invoice.' }, { k: 'Item', v: 'BRK-2040 Rev C', n: 'Same part and revision as the requisition, RFQ and quote.' }, { k: 'Quantity and price', v: '40 at $182.00', n: 'This sets what you owe: $7,280 plus $120 agreed freight.' }, { k: 'Delivery', v: 'May 11, Dock 4', n: 'The promised date. A supplier is on time or late against this line.' }, { k: 'Payment terms', v: 'Net 30', n: 'Payment is due 30 days from the starting point the PO names, often the invoice date.' }, { k: 'Quality clause', v: 'Certificate required', n: 'If it is not on the PO, the supplier may not send it.' }] },
    { type: 'flow', title: 'When is it a contract?', src: { t: 'FAR 13.004, Legal effect of quotations', url: FAR + '13.004' }, cap: 'This is the federal government rule for simplified purchases. Company-to-company deals depend on their own terms and state law, so ask your contracts team.', steps: [
      { t: 'Quote', who: 'Not an offer' }, { t: 'Order issued', who: 'This is the offer' }, { t: 'Supplier accepts', who: 'In writing or by doing the work', out: 1 }, { t: 'Contract', who: 'Now it is binding', out: 1 }] },
    { type: 'tree', title: 'The acknowledgment came back different', ask: 'Does it match your PO?', cap: 'A buyer who catches a changed date on day one has time to fix it.', arms: [
      { if: 'Yes, every line', then: 'File it', p: 'Track the delivery date.' }, { if: 'Date or price changed', then: 'Contact them now', p: 'Settle it before work starts.' }, { if: 'No reply at all', then: 'Follow up', p: 'Silence is a risk, not a yes.' }] }
  ],
  exercises: [
    { type: 'place', mode: 'form', t: 'Build the PO', how: 'You picked Kestrel Ridge: Rev C, $182 each, 5 weeks from April 6. Drag the right values in, or tap a value and then a box. Three values are traps.', tray: 'Values to choose from', slots: ['Item', 'Quantity', 'Unit price', 'Deliver by', 'Payment terms', 'Quality paperwork'], win: 'Six lines, no guesswork. Receiving can check the box and accounts payable can check the bill.', chips: [
      { t: 'BRK-2040 Rev C', to: 0, why: 'this is the part you are buying, so it belongs in Item.' }, { t: '40 each', to: 1, why: 'a count belongs in Quantity.' }, { t: '$182.00', to: 2, why: 'this is the quoted price, so it goes in Unit price.' }, { t: 'May 11', to: 3, why: 'April 6 plus 5 weeks is May 11, so it goes in Deliver by.' }, { t: 'Net 30', to: 4, why: 'this says when you pay, so it goes in Payment terms.' }, { t: 'Certificate of conformance', to: 5, why: 'this is the quality paperwork.' },
      { t: 'BRK-2040 Rev B', to: null, why: 'that is the revision Harlan quoted. You need Rev C.' }, { t: '$164.00', to: null, why: 'that is Blue Vale\'s price, not Kestrel Ridge\'s.' }, { t: 'ASAP', to: null, why: 'nobody can be late against "ASAP." Use a date.' }] },
    { type: 'inspect', t: 'Catch the PO before it goes out', how: 'A teammate drafted this PO from the same quote. Four lines are wrong or missing.', head: 'Draft purchase order PO-5522', win: 'You just stopped a wrong part, a wrong bill and a late argument.', rows: [
      { k: 'Supplier', v: 'Kestrel Ridge Machining', fine: 'That is the supplier you picked.' },
      { k: 'Item', v: 'BRK-2040', ask: 'What is missing?', fixes: [{ t: 'Add Rev C', ok: 1, why: 'Without it, the supplier could ship an older version and say it met the PO.' }, { t: 'Add the word "aluminum"', why: 'The drawing already covers material. The revision is what is missing.' }, { t: 'Add Rev B', why: 'Rev B is the old version. The requisition asks for Rev C.' }] },
      { k: 'Quantity', v: '40 each', fine: 'This matches the requisition and the quote.' },
      { k: 'Unit price', v: '$128.00', ask: 'What went wrong?', fixes: [{ t: 'Digits swapped, correct it to $182.00', ok: 1, why: 'Swapped digits are easy to miss. Compare the PO with the quote line by line.' }, { t: 'Good news, keep the lower price', why: 'The supplier never offered that price. The invoice will not match and payment will stall.' }, { t: 'Use the $164.00 price', why: 'That was a different supplier\'s quote.' }] },
      { k: 'Freight', v: '$120.00', fine: 'It was in the quote, so listing it here avoids a surprise later.' },
      { k: 'Deliver by', v: 'June 11', ask: 'Parts are needed by May 25. What is right?', fixes: [{ t: 'May 11', ok: 1, why: 'Five weeks from April 6 is May 11. It leaves two weeks of cushion.' }, { t: 'May 25', why: 'That is the last possible day. The supplier quoted May 11, so hold them to it.' }, { t: 'As soon as possible', why: 'A PO needs a date that you can measure against.' }] },
      { k: 'Quality paperwork', v: '(blank)', ask: 'What should it say?', fixes: [{ t: 'Certificate of conformance required', ok: 1, why: 'The requisition asked for it, so the PO must too.' }, { t: 'Send whatever you have', why: 'Vague wording gets vague paperwork. Name the document.' }, { t: 'Not needed for brackets', why: 'The requisition says it is needed. A buyer should not drop a quality requirement.' }] },
      { k: 'Terms', v: 'Net 30', fine: 'This matches the RFQ and the quote.' }] }
  ],
  quiz: [
    { topic: 'quote', q: 'You need 100 parts. Supplier A wants $50 each, and Supplier B wants $45 each plus $800 tooling. Who costs less in total?', a: [
      { t: 'Supplier A, by $300', ok: 1, why: 'A is $5,000. B is $4,500 plus $800, which is $5,300.' }, { t: 'Supplier B, by $500', why: 'That leaves out the $800 tooling charge. With it, B costs $5,300.' }, { t: 'They cost the same', why: 'A is $5,000 and B is $5,300. Always add the extras.' }] },
    { topic: 'quote', q: 'The cheapest quote is for Rev B. You asked for Rev C. What do you do?', a: [
      { t: 'Ask the supplier to requote Rev C', ok: 1, why: 'It might be a simple mistake. You need a Rev C price before you can compare.' }, { t: 'Take it, since the parts are nearly the same', why: 'A buyer does not decide that. Revisions change for a reason, and the old one may not fit.' }, { t: 'Put Rev C on the PO at the Rev B price', why: 'The supplier never quoted that. Expect a rejected PO or a price dispute.' }] },
    { topic: 'po', q: 'Under FAR 13.004, when does a quote-based government purchase become a contract?', a: [
      { t: 'When the supplier accepts the order', ok: 1, why: 'The order is the offer. Acceptance makes it binding, in writing or by performing the work.' }, { t: 'When the supplier sends the quote', why: 'The rule says a quotation is not an offer, so it cannot be accepted to form a contract.' }, { t: 'When the requisition is approved', why: 'That is an internal step. The supplier is not involved yet.' }] },
    { topic: 'po', q: 'Your PO says May 11. The acknowledgment says June 1. What now?', a: [
      { t: 'Call the supplier today and settle the date in writing', ok: 1, why: 'The two documents disagree. Early on you still have options.' }, { t: 'Nothing, because your PO date wins', why: 'The supplier just told you they plan on June 1. Ignoring it does not make parts arrive.' }, { t: 'Wait until May 11 to see', why: 'That burns your cushion. By then a backup supplier may be too slow.' }] },
    { topic: 'po', q: 'A manager phones the supplier and asks for 10 extra parts. What should happen?', a: [
      { t: 'The buyer issues a written PO change', ok: 1, why: 'Then the shipment, the PO and the invoice will all say 50.' }, { t: 'Nothing, since the manager is senior', why: 'Rank is not the point. The PO still says 40, so 50 parts will not match it.' }, { t: 'The supplier just adds it to the invoice', why: 'The invoice would not match the PO, so payment would be held.' }] }
  ],
  say: 'I compare quotes on total cost, revision and delivery date, not just the unit price.'
});

const terms = (po, rc, inv) => ['Quantity', po, rc, inv];
LESSONS.push({
  id: 'm2-l3', module: 2, t: 'From delivery to payment', mins: 12, exTopic: ['receiving', 'match'],
  scenes: [
    { alt: 'A truck arriving at a dock', say: 'The truck arrives at Dock 4. Receiving counts the parts and reads the packing slip.',
      art: at(40, 150, truck(), .1, 'left') + at(340, 60, paper('Packing slip', ['PO-5521', 'Qty 40'], 180, 140), 1.2) + at(585, 150, person('#5d8a77', ''), .6) },
    { alt: 'Checking part, count, condition and certificate', say: 'They check the part number, revision, count, damage and paperwork. Aerospace parts often need a certificate of conformance.',
      art: at(60, 110, box('BRK-2040', 120), .1) + ['Right part, Rev C', '40 counted', 'No damage', 'Certificate here'].map((s, i) => at(260, 80 + i * 62, tick(20) + text(36, 9, s, 27, '#fff', 'start'), .8 + i * .6)).join('') },
    { alt: 'A bad box moved to a hold area', say: 'If something is wrong, the parts are set apart and quality is told. They do not go to the assembly line.',
      art: at(90, 120, box('No certificate', 110), .1) + at(270, 170, arrow(100), 1.2, 'fade') + at(400, 70, `<rect width="190" height="200" fill="none" stroke="#d8452b" stroke-width="8" stroke-dasharray="22 12"/>` + text(95, 110, 'HOLD', 48, '#fff'), 1.6) },
    { alt: 'A receipt record next to an invoice', say: 'Good parts get a receipt in the system. Then the supplier sends an invoice, which is the bill.',
      art: at(110, 70, paper('Receipt', ['PO-5521', '40 good'], 170, 160, '#4f7d69'), .2) + at(360, 70, paper('Invoice', ['PO-5521', '40 billed', '$7,400'], 170, 160), 1.6) },
    { alt: 'PO, receipt and invoice compared', say: 'Now the three-way match. Does the invoice agree with what you ordered and what you received?',
      art: [['PO', '40 ordered', '#d8452b'], ['Receipt', '40 good', '#4f7d69'], ['Invoice', '40 billed', '#8a6d2b']].map(([a, b, c], i) => at(40 + i * 195, 60, paper(a, [b, '-', '-'], 170, 150, c), .2 + i * .5)).join('') + at(320, 285, tick(34), 2.4, 'pop') },
    { alt: 'Match leads to pay, mismatch leads to hold', say: 'If they match, pay on time. If they do not, hold the invoice, find out why, and fix it in writing.',
      art: at(170, 110, tick(44), .2, 'pop') + at(170, 215, label('Match: pay', 200), .6) + at(470, 110, cross(44), 1.6, 'pop') + at(470, 215, label('Mismatch: hold', 230, '#d8452b', '#fff'), 2) }
  ],
  extra: { id: 'xhPv43mckqQ', t: 'What is 3-Way Matching & Why Is It Important?', by: 'NetSuite', len: '1:27' },
  visuals: [
    { type: 'flow', title: 'What happens at the dock', cap: 'Each step protects the next one. A miscount here becomes a payment problem later.', steps: [
      { t: 'Unload', who: 'Receiving' }, { t: 'Count and compare', who: 'Packing slip against PO' }, { t: 'Inspect', who: 'Part, revision, damage' }, { t: 'Check paperwork', who: 'Certificate of conformance' }, { t: 'Accept or hold', who: 'Receiving, quality' }] },
    { type: 'doc', title: 'Inside a certificate of conformance', head: 'Certificate of conformance', cap: 'It is the supplier\'s signed statement that the parts meet the requirements. Module 7 goes deeper.', rows: [
      { k: 'PO number', v: 'PO-5521', n: 'Ties the certificate to your order.' }, { k: 'Part and revision', v: 'BRK-2040 Rev C', n: 'Must match the PO and the parts in the box.' }, { k: 'Quantity', v: '40', n: 'Must cover everything that shipped.' }, { k: 'Lot number', v: 'LOT 26-0417', n: 'Lets you trace the parts back to when and how they were made.' }, { k: 'Statement and signature', v: 'M. Reyes, Quality', n: 'Someone with authority says the parts conform.' }] },
    { type: 'match', title: 'The three-way match', cap: 'Three documents, three different sources. That makes honest mistakes and fraud harder to miss.', docs: [
      { t: 'Purchase order', l: ['40 ordered', '$182.00 each', 'Freight $120'] }, { t: 'Receipt', l: ['40 received', '40 accepted', 'Certificate: yes'] }, { t: 'Invoice', l: ['40 billed', '$182.00 each', 'Freight $120'] }], verdict: 'All agree: pay $7,400' },
    { type: 'tree', title: 'Why did the match fail?', ask: 'What does not agree?', cap: 'Holding an invoice is normal. Sitting on it without telling anyone is the mistake.', arms: [
      { if: 'Quantity', then: 'Check receiving, then the supplier', p: 'Short shipment or a miscount?' }, { if: 'Price or a new fee', then: 'Check for a PO change', p: 'No change on file? Ask for a corrected invoice.' }, { if: 'Rejected parts', then: 'Work with quality', p: 'Repair, replace or credit?' }] },
    { type: 'line', title: 'Net 30 on a calendar', cap: 'Here the PO counts 30 days from the invoice date. Paying late can cost you money and goodwill.', pts: [
      { d: 'May 11', t: 'Parts arrive' }, { d: 'May 12', t: 'Invoice dated' }, { d: 'By about May 20', t: 'Match finished' }, { d: 'June 11', t: 'Payment due' }] },
    { type: 'split', title: 'What a government invoice must show', src: { t: 'FAR 32.905(b), Content of invoices', url: FAR + '32.905' }, cap: 'These are some of the items the federal rule lists for a proper invoice. Many company invoices carry the same basics.', cols: [
      { t: 'Who', big: 'Name and address', p: 'The contractor, and where payment goes.' }, { t: 'Which', big: 'Date and numbers', p: 'Invoice date, invoice number and contract number.' }, { t: 'What', big: 'Description and price', p: 'Quantity, unit, unit price and extended price.' }] }
  ],
  exercises: [
    { type: 'place', mode: 'groups', t: 'Which document tells you?', how: 'Drag each fact to the document that proves it, or tap a fact and then a document.', tray: 'Facts', slots: ['Purchase order', 'Receipt', 'Invoice'], win: 'The PO is the promise, the receipt is the reality and the invoice is the ask.', chips: [
      { t: 'The price we agreed to', to: 0, why: 'agreements live in the purchase order.' }, { t: 'The promised delivery date', to: 0, why: 'promises live in the purchase order.' }, { t: 'How many passed inspection', to: 1, why: 'only receiving knows what really showed up.' }, { t: 'The day parts arrived', to: 1, why: 'the dock records this on the receipt.' }, { t: 'How much the supplier wants', to: 2, why: 'the bill is the invoice.' }, { t: 'Where to send payment', to: 2, why: 'the supplier states this on the invoice.' }] },
    { type: 'desk', t: 'Run the payment desk', how: 'Six invoices are waiting. Compare the three columns, then pay or hold.', win: 'You paid clean invoices quickly and gave every hold a next step. That is the job.', cases: [
      { rows: [terms('40', '40 accepted', '40'), ['Unit price', 182, null, 182], ['Freight', 120, null, 120]], note: 'Certificate received.', ans: 'pay', why: 'Everything agrees, so $7,400 is owed.' },
      { rows: [terms('40', '36 accepted', '40'), ['Unit price', 182, null, 182], ['Freight', 120, null, 120]], note: 'Dock counted twice. Four are missing.', ans: 'hold', why: 'You are billed for 40 but only have 36. That is $728 for parts you do not have.', next: [
        { t: 'Tell the supplier and ask where the 4 parts are', ok: 1, why: 'They may ship the rest or correct the invoice. Either way the documents will agree.' }, { t: 'Change the receipt to 40', why: 'Never record parts you did not get. That is a false record.' }, { t: 'Pay it and sort it out later', why: 'Once paid, you have to chase the money. Fix it first.' }] },
      { rows: [terms('40', '40 accepted', '40'), ['Unit price', 182, null, 188], ['Freight', 120, null, 120]], note: 'No PO change on file.', ans: 'hold', why: 'The invoice is $6 over per part. Across 40 parts that is $240.', next: [
        { t: 'Ask for a corrected invoice at $182', ok: 1, why: 'The agreed price is on the PO, and no change was approved.' }, { t: 'Change the PO to $188', why: 'That rewrites the deal to fit the bill. A price increase needs approval first.' }, { t: 'Send the parts back', why: 'The parts are fine. Only the bill is wrong.' }] },
      { rows: [terms('60', '30 accepted', '30'), ['Unit price', 95, null, 95], ['Freight', 0, null, 0]], note: 'PO calls for two shipments of 30.', ans: 'pay', why: 'The PO allows two shipments, and you are billed only for the 30 you got. Pay $2,850 and leave the PO open.' },
      { rows: [terms('40', '35 accepted, 5 rejected', '40'), ['Unit price', 182, null, 182], ['Freight', 120, null, 120]], note: 'Five brackets have cracked holes.', ans: 'hold', why: 'Forty arrived, but only 35 are good. The bill covers all 40.', next: [
        { t: 'Work with quality and the supplier on the 5 parts', ok: 1, why: 'They decide on replacement, repair or credit. Then the invoice can be settled.' }, { t: 'Ask assembly to use them anyway', why: 'Rejected parts must stay off the line. Buyers do not overrule quality.' }, { t: 'Throw the 5 parts away', why: 'The supplier may need them back to find the cause. Keep them set apart.' }] },
      { rows: [terms('40', '40 accepted', '40'), ['Unit price', 182, null, 182], ['Freight', 120, null, 120], ['Rush fee', null, null, 350]], note: 'Supplier says "your team asked us to hurry."', ans: 'hold', why: 'The $350 rush fee is not on the PO.', next: [
        { t: 'Find out who asked and whether it was approved', ok: 1, why: 'If it was approved, document it with a PO change. If not, ask for a corrected invoice.' }, { t: 'Pay it, since $350 is small', why: 'Small unapproved fees add up. The control only works if it applies every time.' }, { t: 'Refuse and stop answering', why: 'Someone may really have asked. Find out before you say no.' }] }] }
  ],
  quiz: [
    { topic: 'match', q: 'Which three documents make up a three-way match?', a: [
      { t: 'PO, receipt, invoice', ok: 1, why: 'What you ordered, what you got and what you are billed for.' }, { t: 'RFQ, quote, PO', why: 'Those come from picking a supplier. They cannot prove what arrived.' }, { t: 'Requisition, PO, packing slip', why: 'This leaves out the invoice, which is the thing you are deciding to pay.' }] },
    { topic: 'match', q: 'You ordered 40 and received 38. The invoice is for 40. What do you do?', a: [
      { t: 'Hold it and contact the supplier', ok: 1, why: 'The bill does not match the receipt. Find the missing 2 or get a corrected invoice.' }, { t: 'Pay for 40, since the PO says 40', why: 'The PO is only one of three checks. You did not receive 40.' }, { t: 'Reject all 38 parts', why: 'The parts are fine and probably needed. Only the count is off.' }] },
    { topic: 'receiving', q: 'Parts arrive without the certificate the PO requires. What is the best move?', a: [
      { t: 'Set them apart and ask the supplier for it', ok: 1, why: 'The parts may be fine, but nobody can show it yet. Quality should know too.' }, { t: 'Send them to assembly, since they look right', why: 'Looks do not prove conformance. Undocumented parts should not reach an aircraft.' }, { t: 'Write your own certificate', why: 'Only the supplier can make that statement. Doing it yourself would be a false record.' }] },
    { topic: 'match', q: 'Terms are Net 30 from the invoice date. The invoice is dated March 1. When is it due?', a: [
      { t: 'March 31', ok: 1, why: 'March 1 plus 30 days is March 31.' }, { t: 'March 30', why: 'That is only 29 days after March 1.' }, { t: 'April 30', why: 'That is 60 days after March 1.' }] },
    { topic: 'receiving', q: 'Why count and inspect parts before recording the receipt?', a: [
      { t: 'The receipt is proof of what you really got', ok: 1, why: 'Payment and stock records both rely on it. If it is wrong, both are wrong.' }, { t: 'To give the supplier time to send the invoice', why: 'The invoice arrives on its own schedule. Inspection protects your records.' }, { t: 'The packing slip is always wrong', why: 'It is usually right. You check because it is only the supplier\'s word.' }] }
  ],
  say: 'Before an invoice is paid, I match it to the PO and the receipt, and I give every mismatch an owner and a next step.'
});
}
