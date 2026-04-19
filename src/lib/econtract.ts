interface ContractDetails {
  customerName: string;
  amount: number;
  duration: number;
  monthlyPayment: number;
  annualRate: number;
  product: string;
}

export function generateEContract(details: ContractDetails) {
  const issueDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const contractId = `NXP-${Date.now().toString().slice(-8)}`;
  const totalRepayment = details.monthlyPayment * details.duration;

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>NexaPay E-Contract ${contractId}</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 40px; color: #111; line-height: 1.55; }
      h1, h2 { margin: 0 0 12px; }
      .muted { color: #666; }
      .box { border: 1px solid #ddd; border-radius: 16px; padding: 18px; margin: 18px 0; }
      .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .tag { display: inline-block; background: #cfff33; color: #000; padding: 6px 10px; border-radius: 999px; font-weight: 700; font-size: 12px; }
    </style>
  </head>
  <body>
    <span class="tag">E-Contract Ready</span>
    <h1>NexaPay Financing Agreement</h1>
    <p class="muted">Contract ID: ${contractId} | Issue date: ${issueDate}</p>

    <div class="box">
      <h2>Customer</h2>
      <p><strong>Name:</strong> ${details.customerName}</p>
      <p><strong>Product:</strong> ${details.product}</p>
    </div>

    <div class="box">
      <h2>Terms</h2>
      <div class="grid">
        <p><strong>Principal:</strong> ${details.amount.toLocaleString()} DT</p>
        <p><strong>Duration:</strong> ${details.duration} months</p>
        <p><strong>Annual rate:</strong> ${details.annualRate}%</p>
        <p><strong>Monthly payment:</strong> ${details.monthlyPayment.toFixed(0)} DT</p>
        <p><strong>Total repayment:</strong> ${totalRepayment.toFixed(0)} DT</p>
        <p><strong>Processing fee:</strong> 50 DT</p>
      </div>
    </div>

    <div class="box">
      <h2>Summary</h2>
      <p>This document confirms that NexaPay has prepared a financing agreement for ${details.customerName} under the product ${details.product}. Final approval remains subject to compliance and underwriting validation.</p>
    </div>

    <div class="box">
      <h2>Signature</h2>
      <p>Customer signature: __________________________</p>
      <p>NexaPay representative: ______________________</p>
    </div>
  </body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${contractId.toLowerCase()}-e-contract.html`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return contractId;
}
