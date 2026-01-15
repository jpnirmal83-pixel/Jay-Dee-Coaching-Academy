// PDF Generator utility for creating downloadable PDFs
export const generatePDF = (title, content, examName, subject) => {
  // Create a simple PDF-like document using browser's print functionality
  const printWindow = window.open('', '_blank')
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title}</title>
      <style>
        @media print {
          @page {
            margin: 1cm;
          }
        }
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          padding: 20px;
          max-width: 800px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          border-bottom: 2px solid #333;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          color: #6366f1;
          margin: 0;
          font-size: 24px;
        }
        .meta-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
          font-size: 12px;
          color: #666;
        }
        .content {
          white-space: pre-line;
          font-size: 14px;
          line-height: 1.8;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #ddd;
          text-align: center;
          font-size: 12px;
          color: #666;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${title}</h1>
      </div>
      <div class="meta-info">
        <div><strong>Exam:</strong> ${examName}</div>
        <div><strong>Subject:</strong> ${subject}</div>
        <div><strong>Date:</strong> ${new Date().toLocaleDateString()}</div>
      </div>
      <div class="content">${content}</div>
      <div class="footer">
        <p>© ${new Date().getFullYear()} Jay Dee Coaching Academy. All rights reserved.</p>
        <p>This material is for educational purposes only.</p>
      </div>
    </body>
    </html>
  `
  
  printWindow.document.write(htmlContent)
  printWindow.document.close()
  
  // Wait for content to load, then trigger print
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }
}

// Alternative: Create downloadable PDF using jsPDF (if library is available)
export const downloadPDF = (title, content, examName, subject) => {
  // Check if jsPDF is available
  if (typeof window !== 'undefined' && window.jspdf) {
    const { jsPDF } = window.jspdf
    const doc = new jsPDF()
    
    // Add title
    doc.setFontSize(18)
    doc.text(title, 105, 20, { align: 'center' })
    
    // Add meta information
    doc.setFontSize(10)
    doc.text(`Exam: ${examName}`, 20, 35)
    doc.text(`Subject: ${subject}`, 20, 42)
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 49)
    
    // Add content
    doc.setFontSize(12)
    const lines = doc.splitTextToSize(content, 170)
    doc.text(lines, 20, 60)
    
    // Add footer
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.text(
        `© ${new Date().getFullYear()} Jay Dee Coaching Academy`,
        105,
        doc.internal.pageSize.height - 10,
        { align: 'center' }
      )
    }
    
    // Save the PDF
    doc.save(`${title.replace(/\s+/g, '_')}.pdf`)
  } else {
    // Fallback to print method
    generatePDF(title, content, examName, subject)
  }
}






