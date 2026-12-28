const form = document.getElementById('trip-form');
    const result = document.getElementById('result');
    const button = form.querySelector('button');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      button.disabled = true;
      button.textContent = 'Planning...';
      result.textContent = '';
      const data = Object.fromEntries(new FormData(form));

      try {
        const response = await fetch('/api/plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const reply = await response.json();
        result.textContent = response.ok ? reply.plan : reply.error;
      } catch {
        result.textContent = 'Something went wrong. Is the server running?';
      } finally {
        button.disabled = false;
        button.textContent = 'Plan my trip';
      }
    });