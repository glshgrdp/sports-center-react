export default function MapEmbed() {
  return (
    <div className="map-wrapper">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.83543450937!2d144.95373531531615!3d-37.816279742021234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d2230d5708!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2str!4v1611234567890!5m2!1sen!2str"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        title="map"
      />
    </div>
  );
}