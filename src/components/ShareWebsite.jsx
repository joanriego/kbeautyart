
"use client";

export default function ShareWebsite() {
  const shareWebsite = async () => {
    const shareData = {
      title: "Kristel Beauty Studio",
      text: "Discover beautiful nail art and eyelash extensions by Kristel!",
      url: window.location.origin,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          await navigator.clipboard.writeText(shareData.url);
          alert("Website link copied!");
        }
      }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert("Website link copied!");
    }
  };

  return (
    <button
      type="button"
      className="nav-share-icon"
      onClick={shareWebsite}
      aria-label="Share website"
      title="Share website"
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2" />
      </svg>
    </button>
  );
}
