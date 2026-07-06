import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyArrowPatch

fig, ax = plt.subplots(figsize=(13, 8))
ax.set_xlim(0, 13)
ax.set_ylim(0, 8)
ax.axis('off')
fig.patch.set_facecolor('#F0F4F8')

# ── helpers ──────────────────────────────────────────────────────────────────

def draw_table(ax, x, y, title, columns, width=4.2, row_h=0.42):
    header_h = 0.52
    total_h = header_h + len(columns) * row_h

    # shadow
    shadow = mpatches.FancyBboxPatch((x + 0.07, y - total_h - 0.07), width, total_h,
                                     boxstyle="round,pad=0.05", linewidth=0,
                                     facecolor='#B0BEC5', zorder=1)
    ax.add_patch(shadow)

    # header
    header = mpatches.FancyBboxPatch((x, y - header_h), width, header_h,
                                     boxstyle="round,pad=0.05", linewidth=1.5,
                                     edgecolor='#1565C0', facecolor='#1976D2', zorder=2)
    ax.add_patch(header)
    ax.text(x + width / 2, y - header_h / 2, title,
            ha='center', va='center', fontsize=13, fontweight='bold',
            color='white', zorder=3)

    # body
    body = mpatches.FancyBboxPatch((x, y - total_h), width, total_h - header_h,
                                   boxstyle="round,pad=0.05", linewidth=1.5,
                                   edgecolor='#1565C0', facecolor='white', zorder=2)
    ax.add_patch(body)

    for i, (col_name, col_type, flags) in enumerate(columns):
        cy = y - header_h - (i + 0.5) * row_h
        is_pk = 'PK' in flags
        is_fk = 'FK' in flags
        is_nn = 'NOT NULL' in flags

        # row stripe
        if i % 2 == 0:
            stripe = mpatches.Rectangle((x + 0.05, cy - row_h / 2 + 0.02),
                                        width - 0.1, row_h - 0.04,
                                        facecolor='#E3F2FD', zorder=2)
            ax.add_patch(stripe)

        # badge
        if is_pk:
            badge_color, badge_text = '#F57F17', 'PK'
        elif is_fk:
            badge_color, badge_text = '#6A1B9A', 'FK'
        else:
            badge_color, badge_text = None, None

        if badge_color:
            badge = mpatches.FancyBboxPatch((x + 0.12, cy - 0.13), 0.38, 0.26,
                                            boxstyle="round,pad=0.03", linewidth=0,
                                            facecolor=badge_color, zorder=3)
            ax.add_patch(badge)
            ax.text(x + 0.31, cy, badge_text, ha='center', va='center',
                    fontsize=7, fontweight='bold', color='white', zorder=4)

        col_x = x + 0.62
        name_color = '#B71C1C' if is_pk else ('#4A148C' if is_fk else '#212121')
        name_weight = 'bold' if (is_pk or is_fk) else 'normal'
        ax.text(col_x, cy, col_name, ha='left', va='center',
                fontsize=9.5, color=name_color, fontweight=name_weight, zorder=3)

        type_str = col_type + (' NN' if is_nn and not is_pk else '')
        ax.text(x + width - 0.12, cy, type_str, ha='right', va='center',
                fontsize=8.5, color='#546E7A', style='italic', zorder=3)

    return total_h


def draw_relationship(ax, x1, y1, x2, y2, label='', card_left='1', card_right='N'):
    ax.annotate('', xy=(x2, y2), xytext=(x1, y1),
                arrowprops=dict(arrowstyle='->', color='#1565C0',
                                lw=2, connectionstyle='arc3,rad=0.0'))
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    if label:
        ax.text(mx, my + 0.18, label, ha='center', va='bottom',
                fontsize=9, color='#37474F',
                bbox=dict(boxstyle='round,pad=0.2', facecolor='#ECEFF1',
                          edgecolor='#90A4AE', linewidth=0.8))
    ax.text(x1 + (0.22 if x2 > x1 else -0.22), y1, card_left,
            ha='center', va='center', fontsize=10, fontweight='bold', color='#1565C0')
    ax.text(x2 - (0.22 if x2 > x1 else -0.22), y2, card_right,
            ha='center', va='center', fontsize=10, fontweight='bold', color='#1565C0')


# ── tables ───────────────────────────────────────────────────────────────────

habits_cols = [
    ('id',          'SERIAL',       ['PK']),
    ('name',        'VARCHAR(100)', ['NOT NULL']),
    ('description', 'TEXT',         []),
    ('category',    'VARCHAR(50)',  ['NOT NULL']),
    ('frequency',   'VARCHAR(20)',  ['NOT NULL']),
    ('created_at',  'TIMESTAMP',    []),
]

logs_cols = [
    ('id',         'SERIAL',      ['PK']),
    ('habit_id',   'INTEGER',     ['FK', 'NOT NULL']),
    ('date',       'DATE',        ['NOT NULL']),
    ('status',     'VARCHAR(20)', ['NOT NULL']),
    ('created_at', 'TIMESTAMP',   []),
]

habits_x, habits_y = 1.2, 7.2
logs_x,   logs_y   = 7.6, 7.2

h_habits = draw_table(ax, habits_x, habits_y, 'habits',     habits_cols)
h_logs   = draw_table(ax, logs_x,   logs_y,   'habit_logs', logs_cols)

# ── relationship line ─────────────────────────────────────────────────────────
# connect right edge of habits (id row) → left edge of habit_logs (habit_id row)
habits_id_y   = habits_y - 0.52 - 0.5 * 0.42          # row 0 centre
logs_fkid_y   = logs_y   - 0.52 - 1.5 * 0.42          # row 1 centre (habit_id)

draw_relationship(ax,
                  habits_x + 4.2, habits_id_y,
                  logs_x,         logs_fkid_y,
                  label='has', card_left='1', card_right='N')

# ── legend ────────────────────────────────────────────────────────────────────
legend_items = [
    mpatches.Patch(facecolor='#F57F17', label='Primary Key (PK)'),
    mpatches.Patch(facecolor='#6A1B9A', label='Foreign Key (FK)'),
    mpatches.Patch(facecolor='#E3F2FD', edgecolor='#90A4AE', label='Alternate row'),
]
ax.legend(handles=legend_items, loc='lower right', fontsize=9,
          framealpha=0.9, edgecolor='#90A4AE')

# ── title & constraint note ───────────────────────────────────────────────────
ax.text(6.5, 7.65, 'Smart Habit Tracker — ER Diagram',
        ha='center', va='center', fontsize=16, fontweight='bold', color='#0D47A1')

ax.text(6.5, 0.35,
        'Constraint: UNIQUE(habit_id, date)  |  ON DELETE CASCADE  |  Database: PostgreSQL (testdb)',
        ha='center', va='center', fontsize=8.5, color='#546E7A',
        bbox=dict(boxstyle='round,pad=0.3', facecolor='#ECEFF1', edgecolor='#B0BEC5'))

plt.tight_layout()
out = r'c:\Users\HP\OneDrive\Desktop\Smart Habit Tracker\er_diagram.png'
plt.savefig(out, dpi=150, bbox_inches='tight', facecolor=fig.get_facecolor())
print(f'Saved: {out}')
