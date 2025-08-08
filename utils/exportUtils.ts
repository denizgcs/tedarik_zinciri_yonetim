
const convertToCSV = (data: any[]): string => {
    if (data.length === 0) {
        return '';
    }
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];

    for (const row of data) {
        const values = headers.map(header => {
            let cell = row[header] === null || row[header] === undefined ? '' : row[header];
            cell = String(cell);
            // Escape quotes by doubling them
            if (cell.includes('"')) {
                cell = cell.replace(/"/g, '""');
            }
            // If the cell contains a comma, newline, or quote, enclose it in quotes
            if (cell.includes(',') || cell.includes('\n') || cell.includes('"')) {
                cell = `"${cell}"`;
            }
            return cell;
        });
        csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
};


export const exportToCsv = (filename: string, data: any[]): void => {
    if (!data || data.length === 0) {
        alert("Dışa aktarılacak veri bulunamadı.");
        return;
    }

    const csvString = convertToCSV(data);
    // Add BOM for Excel compatibility with UTF-8 (especially for Turkish characters)
    const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `${filename}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};