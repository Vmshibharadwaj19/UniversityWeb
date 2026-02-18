import "./Location.css";

const location =
"https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d3888.988689677594!2d77.60128227431788!3d12.908448316261211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e2!4m0!4m5!1s0x3bae1507668ef33b%3A0x851d9ed54d80319b!2sAkash%20pg%20for%20gents%2C%20%231%262%20%2C%20NS%20palya%2C%20Bannergatta%20Road%2C%204th%20Main%20Rd%2C%20Dollar%20Layout%2C%20Stage%202%2C%20BTM%20Layout%2C%20Bengaluru%2C%20Karnataka%20560076!3m2!1d12.9084431!2d77.6038572!5e0!3m2!1sen!2sin!4v1758311459325!5m2!1sen!2sin";
const Location = () => {
  return (
    <section className="location">
      <iframe
        src={location}
        width="600"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default Location;
