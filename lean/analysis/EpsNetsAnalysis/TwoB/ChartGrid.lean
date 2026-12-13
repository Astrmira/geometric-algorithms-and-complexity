module

public import EpsNetsAnalysis.TwoB.ChartTurn

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {E F : Ell} {p q : Pt}


def stepSize (j : ℤ) := (2:ℝ)^j

theorem step_pos (j : ℤ) : 0 < stepSize j := by unfold stepSize; positivity

def InScale (E : Ell) (j : ℤ) :=
  stepSize j ≤ E.a ∧ E.a < 2*stepSize j

theorem InScale.y {i : ℤ} (h : InScale E i) (n : Normal E) :
    stepSize i ≤ 2*E.b ∧ E.b < 2*stepSize i :=
  ⟨h.1.trans n.2,n.1.trans_lt h.2⟩

def bin (j : ℤ) (x : ℝ) := ⌊32*x/stepSize j⌋

theorem bin_bounds (j : ℤ) (x : ℝ) :
    (bin j x:ℝ)*stepSize j ≤ 32*x ∧ 32*x < ((bin j x:ℝ)+1)*stepSize j :=
  ⟨(le_div_iff₀ (step_pos j)).mp (Int.floor_le _),
    (div_lt_iff₀ (step_pos j)).mp (Int.lt_floor_add_one _)⟩

theorem bin_close {j : ℤ} {x y : ℝ} (h : bin j x = bin j y) :
    32*|x-y| < stepSize j := by
  obtain ⟨l,r⟩ := bin_bounds j x
  rw [h] at l r
  obtain ⟨p,q⟩ := bin_bounds j y
  rw [mul_comm,← lt_div_iff₀ (by norm_num : (0:ℝ) < 32),abs_lt]
  constructor <;> linarith

theorem scale_exists (E : Ell) : ∃ j, InScale E j := by
  obtain ⟨j,h,r⟩ := exists_mem_Ico_zpow E.a_pos (show (1:ℝ)<2 by norm_num)
  rw [zpow_add₀ (by norm_num : (2:ℝ) ≠ 0),zpow_one,mul_comm] at r
  exact ⟨j,h,r⟩

def phase (n : ℕ) (i : ℤ) : Fin (n+1) :=
  ⟨(i%(n+1:ℕ)).toNat,by
    have h : 0 < ((n+1 : ℕ) : ℤ) := by omega
    exact (Int.toNat_lt (Int.emod_nonneg _ h.ne')).mpr (Int.emod_lt_of_pos _ h)⟩

theorem phase_eq {n : ℕ} {i j : ℤ} (h : phase n i = phase n j) :
    i % (n+1:ℕ) = j % (n+1:ℕ) := by
  have g : 0 < ((n+1:ℕ) : ℤ) := by omega
  have e : (i%(n+1:ℕ)).toNat = (j%(n+1:ℕ)).toNat := congrArg Fin.val h
  have u := Int.emod_nonneg i g.ne'
  have v := Int.emod_nonneg j g.ne'
  omega

theorem bin_back {j : ℤ} {x y : ℝ}
    (h : phase 255 (bin j x) = phase 255 (bin j y)) (w : |x-y| ≤ 4*stepSize j) :
    bin j x = bin j y := by
  obtain ⟨l,r⟩ := bin_bounds j x
  obtain ⟨p,q⟩ := bin_bounds j y
  obtain ⟨a,b⟩ := abs_le.mp w
  have lo : (bin j x:ℝ) < bin j y + 129 := by
    apply lt_of_mul_lt_mul_right _ (step_pos j).le
    linarith only [l,q,mul_le_mul_of_nonneg_left b (by norm_num : (0:ℝ) ≤ 32)]
  have hi : (bin j y:ℝ) < bin j x + 129 := by
    apply lt_of_mul_lt_mul_right _ (step_pos j).le
    linarith only [p,r,mul_le_mul_of_nonneg_left a (by norm_num : (0:ℝ) ≤ 32)]
  have o : bin j x < bin j y + 129 := by exact_mod_cast lo
  have v : bin j y < bin j x + 129 := by exact_mod_cast hi
  have e : bin j x % 256 = bin j y % 256 := phase_eq h
  omega

theorem far_scale {i j : ℤ} (p : InScale E i) (q : InScale F j)
    (h : phase 8 i = phase 8 j) (l : i < j) : 200*E.a ≤ F.a := by
  have e : i % 9 = j % 9 := phase_eq h
  have r : i + 9 ≤ j := by omega
  have a := zpow_le_zpow_right₀ (show (1:ℝ) ≤ 2 by norm_num) r
  rw [zpow_add₀ (by norm_num : (2:ℝ) ≠ 0)] at a
  have s : stepSize i * 512 ≤ stepSize j := by
    norm_num at a
    exact a
  linarith only [step_pos i,s,p.2,q.1]

structure Tile where
  scale : ℤ
  x : ℤ
  y : ℤ
  a : ℤ
  b : ℤ
  turn : Turn

def tile (E : Ell) (i : ℤ) (v : Turn) : Tile :=
  ⟨i,bin i E.cx,bin i E.cy,bin i E.a,bin i E.b,v⟩

abbrev Ink := Fin 9 × Fin 256 × Fin 256 × Fin 256 × Fin 256 × Turn

def dye (t : Tile) : Ink :=
  (phase 8 t.scale,phase 255 t.x,phase 255 t.y,phase 255 t.a,phase 255 t.b,t.turn)

variable {i j : ℤ} {v w : Turn}

theorem tile_aligned (n : Normal F) (h : InScale F j)
    (e : tile E i v = tile F j w) : Aligned E F := by
  have a : i = j := congrArg Tile.scale e
  subst i
  have x := bin_close (show bin j E.cx = bin j F.cx from congrArg Tile.x e)
  have y := bin_close (show bin j E.cy = bin j F.cy from congrArg Tile.y e)
  have r := bin_close (show bin j E.a = bin j F.a from congrArg Tile.a e)
  have s := bin_close (show bin j E.b = bin j F.b from congrArg Tile.b e)
  have l := (h.y n).1
  exact ⟨by linarith only [h.1,x,F.a_pos],by linarith only [l,y],
    by linarith only [h.1,r,le_abs_self (E.a-F.a),F.a_pos],
    by linarith only [l,s,le_abs_self (E.b-F.b)]⟩

theorem tile_back (en : Normal E) (fn : Normal F) (a : InScale E i) (b : InScale F i)
    (t : Simultaneous E F) (e : dye (tile E i v) = dye (tile F i w)) :
    tile E i v = tile F i w := by
  obtain ⟨x,y⟩ := t.near
  have r := (a.y en).2
  have s := (b.y fn).2
  simp only [dye,tile,Prod.mk.injEq,true_and] at e
  obtain ⟨px,py,pa,pb,f⟩ := e
  have qx := bin_back px (by linarith only [x,a.2,b.2])
  have qy := bin_back py (by linarith only [y,r,s])
  have qa := bin_back pa (abs_le.mpr (by
    constructor <;> linarith only [a.2,b.2,E.a_pos,F.a_pos]))
  have qb := bin_back pb (abs_le.mpr (by
    constructor <;> linarith only [r,s,E.b_pos,F.b_pos]))
  unfold tile
  rw [qx,qy,qa,qb,f]

theorem tile_chord (en : Normal E) (fn : Normal F) (a : InScale E i) (b : InScale F j)
    (e : dye (tile E i v) = dye (tile F j w))
    {x y z : Pt} (h : Segment p q z) (h' : Segment x y z)
    (ip : radialSq E p < 1) (iq : radialSq E q < 1)
    (ox : 1 < radialSq E x) (oy : 1 < radialSq E y)
    (op : 1 < radialSq F p) (oq : 1 < radialSq F q)
    (ix : radialSq F x < 1) (iy : radialSq F y < 1) :
    tile E i v = tile F j w := by
  have m : phase 8 i = phase 8 j := congrArg Prod.fst e
  rcases lt_trichotomy i j with l|l|l
  · exact (en.non_cross fn (far_scale a b m l) h h' ip iq ox oy op oq ix iy).elim
  · subst j
    exact tile_back en fn a b ⟨z,h.contains ip iq,h'.contains ix iy⟩ e
  · exact (fn.non_cross en (far_scale b a m.symm l) h' h ix iy op oq ox oy ip iq).elim

end
end EpsNets3D.TwoB.Upper
