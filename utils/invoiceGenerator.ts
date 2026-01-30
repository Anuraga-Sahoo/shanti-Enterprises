
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { OrderDetails, PRODUCTS } from '../types';

export const generateInvoice = (order: OrderDetails) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  
  // Colors
  const BRAND_COLOR = [76, 29, 149]; // Deep Purple #4C1D95
  const TEXT_COLOR = [51, 65, 85];   // Slate 700
  const GRAY_COLOR = [100, 116, 139]; // Slate 500

  // Helper to parse price
  const getPriceValue = (priceStr: string) => parseFloat(priceStr.replace(/[^0-9.]/g, ''));

  // Find Product Price & Calculate Totals
  const product = PRODUCTS.find(p => p.name === order.productName);
  const unitPrice = product ? getPriceValue(product.price) : 0;
  const totalAmount = unitPrice * order.quantity;

  // --- 1. HEADER SECTION ---
  
  // Left: Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(40);
  doc.setTextColor(BRAND_COLOR[0], BRAND_COLOR[1], BRAND_COLOR[2]);
  doc.text("Invoice", 15, 30);

  // Left: Logo Placeholder / Company Name Box
  doc.setFillColor(241, 245, 249); // Light slate bg
  doc.rect(15, 40, 60, 25, 'F');
  doc.setFontSize(14);
  doc.setTextColor(BRAND_COLOR[0], BRAND_COLOR[1], BRAND_COLOR[2]);
  doc.text("SHANTI", 25, 53);
  doc.setFontSize(10);
  doc.text("ENTERPRISES", 25, 58);

  // Right: Business Details
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text("Shanti Enterprises", pageWidth - 15, 30, { align: 'right' });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(GRAY_COLOR[0], GRAY_COLOR[1], GRAY_COLOR[2]);
  doc.text("Plot No-24/1739, PJ College Road", pageWidth - 15, 36, { align: 'right' });
  doc.text("Kesura, Bhubaneshwar", pageWidth - 15, 41, { align: 'right' });
  doc.text("Odisha - 752101", pageWidth - 15, 46, { align: 'right' });
  doc.text("shantienterprises.0205@gmail.com", pageWidth - 15, 51, { align: 'right' });
  doc.text("+91 9853035781", pageWidth - 15, 56, { align: 'right' });

  // --- 2. DETAILS SECTION (Gray Band or Spacing) ---
  const detailsY = 80;
  
  // Left Column: Invoice Details
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(GRAY_COLOR[0], GRAY_COLOR[1], GRAY_COLOR[2]);
  doc.text("INVOICE DETAILS", 15, detailsY);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.text("Invoice #", 15, detailsY + 8);
  doc.text("Date Issued", 15, detailsY + 14);
  
  doc.setFont("helvetica", "normal");
  doc.text(order.orderId, 45, detailsY + 8);
  doc.text(order.timestamp, 45, detailsY + 14);

  // Right Column: Bill To
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(GRAY_COLOR[0], GRAY_COLOR[1], GRAY_COLOR[2]);
  doc.text("BILL TO", pageWidth - 100, detailsY);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(order.customerName, pageWidth - 100, detailsY + 8);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  
  // Address Split
  const addressLines = doc.splitTextToSize(order.address, 80);
  doc.text(addressLines, pageWidth - 100, detailsY + 14);
  doc.text(`Phone: ${order.contactNumber}`, pageWidth - 100, detailsY + 14 + (addressLines.length * 5));

  // --- 3. TABLE ---
  autoTable(doc, {
    startY: detailsY + 35,
    head: [['ITEM', 'DESCRIPTION', 'QTY', 'RATE', 'AMOUNT']],
    body: [
      [
        order.productName,
        `${order.brandName} - ${order.category}${order.details ? `\nNote: ${order.details}` : ''}`,
        order.quantity.toString(),
        `₹${unitPrice.toLocaleString('en-IN')}`,
        `₹${totalAmount.toLocaleString('en-IN')}`
      ]
    ],
    theme: 'plain',
    headStyles: {
      fillColor: [255, 255, 255],
      textColor: GRAY_COLOR,
      fontStyle: 'bold',
      fontSize: 9,
      halign: 'left',
      cellPadding: { bottom: 5 }
    },
    bodyStyles: {
      textColor: [0, 0, 0],
      fontSize: 10,
      cellPadding: { top: 8, bottom: 8 },
      valign: 'top'
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50 },
      1: { cellWidth: 70 },
      3: { halign: 'right' },
      4: { halign: 'right', fontStyle: 'bold' }
    },
    // Draw lines only top and bottom of header/body
    didDrawPage: (data) => {
      // Header line
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(15, data.settings.startY + 7, pageWidth - 15, data.settings.startY + 7);
    },
    didDrawCell: (data) => {
      // Bottom line for rows
      if (data.section === 'body' && data.row.index === data.table.body.length - 1) {
         doc.setDrawColor(0, 0, 0);
         doc.setLineWidth(0.5);
         doc.line(15, data.cell.y + data.cell.height, pageWidth - 15, data.cell.y + data.cell.height);
      }
    }
  });

  // --- 4. BOTTOM SECTION ---
  // @ts-ignore
  const finalY = doc.lastAutoTable.finalY + 10;

  // Left Side: Terms / Payment Status
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(GRAY_COLOR[0], GRAY_COLOR[1], GRAY_COLOR[2]);
  doc.text("PAYMENT DETAILS & TERMS", 15, finalY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  let termY = finalY + 8;
  doc.text(`Payment Mode: ${order.paymentMode}`, 15, termY);
  termY += 6;
  
  if (order.transactionId) {
    doc.text(`Transaction ID: ${order.transactionId}`, 15, termY);
    termY += 6;
  }

  // Payment Status Styling
  const isPaid = order.paymentStatus === 'Paid';
  const statusText = isPaid ? "PAID" : (order.paymentMode === 'Cash' ? "OFFLINE PAYMENT" : "DUE");
  const statusColor = isPaid ? [34, 197, 94] : (order.paymentMode === 'Cash' ? [100, 116, 139] : [220, 38, 38]);

  doc.text("Status: ", 15, termY);
  doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.setFont("helvetica", "bold");
  doc.text(statusText, 30, termY);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(GRAY_COLOR[0], GRAY_COLOR[1], GRAY_COLOR[2]);
  doc.setFontSize(9);
  doc.text("Thank you for choosing Shanti Enterprises.", 15, termY + 10);
  doc.text("Goods once sold cannot be returned.", 15, termY + 15);


  // Right Side: Totals
  const rightColX = pageWidth - 60;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);

  doc.text("Subtotal", rightColX, finalY, { align: 'left' });
  doc.text(`₹${totalAmount.toLocaleString('en-IN')}`, pageWidth - 15, finalY, { align: 'right' });

  doc.text("Tax (0%)", rightColX, finalY + 8, { align: 'left' });
  doc.text("₹0.00", pageWidth - 15, finalY + 8, { align: 'right' });
  
  // Total Line
  doc.setDrawColor(0, 0, 0);
  doc.line(rightColX, finalY + 12, pageWidth - 15, finalY + 12);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Total", rightColX, finalY + 20, { align: 'left' });
  doc.text(`₹${totalAmount.toLocaleString('en-IN')}`, pageWidth - 15, finalY + 20, { align: 'right' });


  // --- 5. WATERMARK (Optional but good for status) ---
  if (isPaid || order.paymentMode === 'Cash') {
      doc.saveGraphicsState();
      doc.setGState(new (doc as any).GState({ opacity: 0.1 }));
      doc.setFontSize(60);
      doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
      doc.text(statusText, pageWidth / 2, pageHeight / 2, { align: 'center', angle: 35 });
      doc.restoreGraphicsState();
  }

  // --- 6. FOOTER BRANDING ---
  doc.setFillColor(BRAND_COLOR[0], BRAND_COLOR[1], BRAND_COLOR[2]);
  doc.rect(0, pageHeight - 20, pageWidth, 20, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text("Shanti Enterprises - Authorized Distributor", pageWidth / 2, pageHeight - 8, { align: 'center' });


  // Save
  doc.save(`Shanti_Invoice_${order.orderId}.pdf`);
};
