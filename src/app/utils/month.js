export const getFirstDayOfMonth = (monthOffset = 0) => {
    const date = new Date();
    date.setMonth(date.getMonth() + monthOffset);
    date.setDate(1);
    date.setHours(0, 0, 0, 0); // Set to start of day
    return date;
  };
  
  // Function to get the last day of the month
  export const getLastDayOfMonth = (monthOffset = 0) => {
    const date = new Date();
    date.setMonth(date.getMonth() + monthOffset + 1);
    date.setDate(0); // Last day of the month
    date.setHours(23, 59, 59, 999); // Set to end of day
    return date;
  };
