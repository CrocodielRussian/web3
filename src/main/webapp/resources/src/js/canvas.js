window.handleAjaxComplete = function() {
    if (typeof canvasManager !== 'undefined') {
        canvasManager.initCanvas();
    }
};

const canvasManager = {
    canvas: null,
    ctx: null,
    CANVAS_WIDTH: 400,
    CANVAS_HEIGHT: 400,

    getElement: function(id) {
        return document.getElementById('mainForm:' + id);
    },

    initCanvas: function() {
        this.canvas = document.getElementById('graph');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
            this.canvas.addEventListener('click', this.handleCanvasClick.bind(this));
            this.updateGraph();
        }
    },

    handleCanvasClick: function(event) {
        if (!this.canvas || !this.ctx) return;

        const rInput = this.getElement('rInput');
        if (!rInput) return;

        const r = parseFloat(rInput.value);

        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const center = this.CANVAS_WIDTH / 2;
        const scale = this.CANVAS_WIDTH / 3 / r;

        const graphX = ((x - center) / scale).toFixed(2);
        const graphY = ((center - y) / scale).toFixed(2);

        this.getElement('xHidden').value = graphX;
        this.getElement('yHidden').value = graphY;

        plotPoint();
    },

    updateGraph: function() {
        if (!this.canvas || !this.ctx) return;

        const rInput = this.getElement('rInput');
        if (!rInput) return;

        const r = parseFloat(rInput.value);
        <!--           if (!r || r < 1 || r > 4) return;-->

        this.ctx.clearRect(0, 0, this.CANVAS_WIDTH, this.CANVAS_HEIGHT);
        this.drawGrid(r);
        this.drawAreas(r);
        this.drawPoints();
    },

    drawGrid: function(r) {
        const center = this.CANVAS_WIDTH / 2;
        const scale = this.CANVAS_WIDTH / 3 / r;


        this.ctx.beginPath();
        this.ctx.moveTo(0, center);
        this.ctx.lineTo(this.CANVAS_WIDTH, center);
        this.ctx.moveTo(center, 0);
        this.ctx.lineTo(center, this.CANVAS_HEIGHT);
        this.ctx.strokeStyle = 'black';
        this.ctx.stroke();

        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        this.ctx.fillStyle = 'black';

        [-r, -r/2, r/2, r].forEach(value => {
            const x = center + value * scale;
            const y = center - value * scale;

            this.ctx.beginPath();
            this.ctx.moveTo(x, center - 5);
            this.ctx.lineTo(x, center + 5);
            this.ctx.moveTo(center - 5, y);
            this.ctx.lineTo(center + 5, y);
            this.ctx.stroke();

            this.ctx.fillText(value.toString(), x, center + 20);
            this.ctx.fillText(value.toString(), center - 20, y);
        });
    },

    drawAreas: function(r) {
        const centerX = this.CANVAS_WIDTH / 2;
        const centerY = this.CANVAS_HEIGHT / 2;
        const scale = this.CANVAS_WIDTH / 3 / r;

        ctx.fillStyle = 'rgba(0, 0, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(centerX, centerY, r / 2 * scale / 2, Math.PI / 2, Math.PI);
        ctx.lineTo(centerX, centerY);
        ctx.fill();
        ctx.closePath();

        ctx.beginPath();
        ctx.rect(centerX, centerY, -r * scale / 2, -r * scale / 2);
        ctx.fill();
        ctx.closePath();

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX, centerY - r * scale / 2);
        ctx.lineTo(centerX + r / 2 * scale, centerY);
        ctx.fill();
        ctx.closePath();
    },

    drawPoints: function() {
        const rInput = this.getElement('rInput');
        if (!rInput) return;

        const r = parseFloat(rInput.value);
        if (!r) return;

        const center = this.CANVAS_WIDTH / 2;
        const scale = this.CANVAS_WIDTH / 3 / r;

        // Updated selector to match PrimeFaces table
        const table = document.querySelector('[id$="resultsTable"]');
        if (!table) return;

        const rows = table.querySelectorAll('tbody tr');

        rows.forEach(row => {
            const cells = row.cells;
            <!--          if (!cells || cells.length < 4) return;-->

            try {
                const x = parseFloat(cells[0].textContent.trim());
                const y = parseFloat(cells[1].textContent.trim());
                const hit = cells[3].textContent.trim() === 'Yes';


                if (isNaN(x) || isNaN(y)) return;


                const canvasX = center + x * scale;
                const canvasY = center - y * scale;


                this.ctx.beginPath();
                this.ctx.arc(canvasX, canvasY, 4, 0, 2 * Math.PI);
                this.ctx.fillStyle = hit ? 'green' : 'red';
                this.ctx.fill();
                this.ctx.strokeStyle = 'black';
                this.ctx.stroke();
            } catch (e) {
                console.error('Error drawing point:', e);
            }
        });
    }

};


document.addEventListener('DOMContentLoaded', function() {
    canvasManager.initCanvas();
});