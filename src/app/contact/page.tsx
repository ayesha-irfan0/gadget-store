export default function ContactPage() {
  return (
    <main className="pt-24 max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 border rounded"/>
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded"/>
        <textarea placeholder="Message" className="w-full p-2 border rounded"></textarea>
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Send</button>
      </form>
    </main>
  );
}
