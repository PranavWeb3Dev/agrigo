async function loadHeader() {
    const response = await fetch('../../public/components/header.html');
    const headerHTML = await response.text();
    document.querySelector('#header').innerHTML = headerHTML;
}


loadHeader();