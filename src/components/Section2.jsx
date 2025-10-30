function Section2() {
  return (
    <div className="p-6 bg-gray-100 rounded-lg">
      <h2 className="text-xl font-bold text-gray-800">Section2</h2>
      <p className="text-gray-600">Component generation failed. Content data:</p>
      <pre className="text-xs bg-white p-2 rounded mt-2 overflow-auto">
        {JSON.stringify({"id":"section-1","headings":[],"paragraphs":[],"images":[],"buttons":[],"html":"<div style=\"text-align: left;\">\n            <br>\n            &nbsp;&nbsp; © Copyright 2015 Eugene J. McDonald, All Rights Reserved.  <a href=\"agreement.html\">Disclaimer &amp; Terms of Use</a>.  Attorney Advertising<br>\n            <br>\n        </div>"}, null, 2)}
      </pre>
    </div>
  );
}

export default Section2;