function submitData(method) {
  const name = document.getElementById("inputName").value;
  const subject = document.getElementById("inputSubject").value;
  const message = document.getElementById("inputMessage").value;

  // Email dan nomor HP (pake format 62)
  const myEmail = "fatahillahyusuf4@gmail.com";
  const myPhone = "62895337549000";

  if (!name || !subject || !message) {
    return alert("Mohon isi semua data!");
  }

  if (method === "email") {
    const mailtoLink = `mailto:${myEmail}?subject=${subject}&body=Halo Admin Fruitamin, saya ${name}. %0D%0A%0D%0A${message}`;
    window.location.href = mailtoLink;
  } else {
    const waLink = `https://api.whatsapp.com/send?phone=${myPhone}&text=Halo Admin Fruitamin,%0A%0ANama: *${name}*%0AAlasan: *${subject}*%0A%0A_Pesan:_ %0A${message}`;
    window.open(waLink, "_blank");
  }
}
