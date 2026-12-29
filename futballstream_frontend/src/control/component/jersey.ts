import markup from '../../assets/svg/jersey.svg?raw';

export function setNumber(svg: SVGSVGElement, number: number | string) {
    const value = String(number);
    if (!/^\d{1,3}$/.test(value)) throw new RangeError('Use one to three digits');
    const text = svg.querySelector<SVGTextElement>('.jersey-number')!;
    text.textContent = value;
    text.setAttribute('font-size', String([0, 208, 160, 106][value.length]));
    svg.querySelector('.jersey-label')!.textContent = 'Player ' + value;
}

export function createJersey(number: number | string, shirt?: string, ink?: string) {
    console.log("Jersey markup:", markup);

    const template = document.createElement('template');
    template.innerHTML = markup.trim();
    const svg = template.content.firstElementChild as SVGSVGElement;
    if (shirt) svg.style.setProperty('--jersey-color', shirt);
    if (ink) svg.style.setProperty('--number-color', ink);
    setNumber(svg, number);
    return svg;
}

