function sendPackage(packageName){

    let whatsappNumber = "0603032664";

    let message =
    "Hello PoloSites,%0A%0A" +
    "I would like to enquire about the " +
    packageName +
    " package.%0A%0APlease contact me with more information.";

    let url =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    message;

    window.open(url, "_blank");
}