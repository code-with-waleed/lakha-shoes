export default function SizeGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Size Guide</h1>
      <p className="text-muted mb-8">Find your perfect fit with our detailed size chart.</p>

      <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 mb-8">
        <h2 className="text-lg font-semibold mb-4">How to Measure</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-muted">
          <li>Place your foot on a piece of paper against a wall.</li>
          <li>Mark the longest point of your foot (heel to toe).</li>
          <li>Measure the distance in centimeters.</li>
          <li>Match your measurement to the chart below.</li>
        </ol>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-primary text-white">
              <th className="px-5 py-3 font-medium">UK Size</th>
              <th className="px-5 py-3 font-medium">EU Size</th>
              <th className="px-5 py-3 font-medium">US Size</th>
              <th className="px-5 py-3 font-medium">Foot Length (cm)</th>
              <th className="px-5 py-3 font-medium">Foot Length (in)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { uk: '6', eu: '39', us: '7', cm: '24.5', inch: '9.6' },
              { uk: '6.5', eu: '39.5', us: '7.5', cm: '24.8', inch: '9.8' },
              { uk: '7', eu: '40', us: '8', cm: '25.0', inch: '9.8' },
              { uk: '7.5', eu: '40.5', us: '8.5', cm: '25.5', inch: '10.0' },
              { uk: '8', eu: '41', us: '9', cm: '26.0', inch: '10.2' },
              { uk: '8.5', eu: '41.5', us: '9.5', cm: '26.5', inch: '10.4' },
              { uk: '9', eu: '42', us: '10', cm: '27.0', inch: '10.6' },
              { uk: '9.5', eu: '42.5', us: '10.5', cm: '27.3', inch: '10.7' },
              { uk: '10', eu: '43', us: '11', cm: '27.5', inch: '10.8' },
              { uk: '10.5', eu: '43.5', us: '11.5', cm: '28.0', inch: '11.0' },
              { uk: '11', eu: '44', us: '12', cm: '28.5', inch: '11.2' },
              { uk: '11.5', eu: '44.5', us: '12.5', cm: '28.8', inch: '11.3' },
              { uk: '12', eu: '45', us: '13', cm: '29.0', inch: '11.4' },
            ].map((row) => (
              <tr key={row.uk} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3 font-medium">{row.uk}</td>
                <td className="px-5 py-3">{row.eu}</td>
                <td className="px-5 py-3">{row.us}</td>
                <td className="px-5 py-3">{row.cm}</td>
                <td className="px-5 py-3">{row.inch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 bg-accent/10 rounded-2xl p-6">
        <h3 className="font-semibold text-primary mb-2">Pro Tips</h3>
        <ul className="text-sm text-muted space-y-1.5 list-disc pl-5">
          <li>Measure your feet at the end of the day when they are slightly swollen.</li>
          <li>If you are between sizes, choose the larger size for a comfortable fit.</li>
          <li>If you have wide feet, consider going up half a size.</li>
          <li>Wear the socks you plan to wear with the shoes while measuring.</li>
        </ul>
      </div>
    </div>
  );
}
