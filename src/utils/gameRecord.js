function twoDigits(number) {
  return String(number).padStart(2, '0');
}

export function formatDateSave(date) {
  const day = [date.getFullYear(), twoDigits(date.getMonth() + 1), twoDigits(date.getDate())].join('-');
  const time = [twoDigits(date.getHours()), twoDigits(date.getMinutes()), twoDigits(date.getSeconds())].join(':');
  return `${day} ${time}`;
}