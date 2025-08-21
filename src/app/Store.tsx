import Image from "next/image";

export default function Store() {
  return (
    <div className="back_shad">
      <div className="flex items-center justify-center gap-3 mb-3">
        <Image
          src="/google_store.png"
          alt="google_store"
          width={220}
          height={73}
        />
        <Image
          src="/apple_store.png"
          alt="apple_store"
          width={220}
          height={73}
        />
      </div>
      <p>Download today our free mobile application for iOS and Android</p>
    </div>
  );
}
