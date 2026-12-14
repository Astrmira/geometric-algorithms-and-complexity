module

public import EpsNetsAnalysis.Transversals.Lines.Lattice
public import EpsNetsAnalysis.Transversals.Lines.Forcing

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

namespace Lattice

def Hard (T : Finset (Site k)) :=
  ∀ U ⊆ T, 131072*U.card ≤ k*2^(4*k) →
    ∃ j : Axis k, Disjoint (line j) U ∧ k < 4*(line j ∩ T).card

theorem site_count (h : 0 < k) : Fintype.card (Site k) = k*2^(4*k) := by
  unfold Site
  rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fin,width_eq h]

theorem hard (h : 0 < k) : ∃ T : Finset (Site k), Hard T := by
  have hn : Nonempty (Site k) := Fintype.card_pos_iff.mp (by rw [site_count h];positivity)
  simpa only [Hard,site_count h] using (regular k).avoid

abbrev Child (k m : ℕ) := Site k × Fin (2^m)

def row (T : Finset (Site k)) (p : Site k) :=
  if p ∈ T then p.2.val else p.2.val + width k

theorem row_lt (T : Finset (Site k)) (p : Site k) : row T p < 2*width k := by
  unfold row
  split <;> omega

theorem row_on (T : Finset (Site k)) (j : Axis k) (p : Site k) :
    row T p = height j p.1 ↔ p ∈ line j ∩ T := by
  rw [mem_inter,line_mem]
  by_cases t : p ∈ T
  · simp [row,t]
  have a := height_lt j p.1
  simp only [row,t,↓reduceIte,and_false,iff_false]
  omega

def step (m : ℕ) := 8*2^m

def X (p : Child k m) := p.1.1.val
def Y (T : Finset (Site k)) (p : Child k m) := step m * row T p.1 + (2*p.2.val+1)

theorem xy_inj (T : Finset (Site k)) :
    Function.Injective (fun p : Child k m => (X p,Y T p)) := by
  intro p q h
  obtain ⟨a,b⟩ := Prod.mk.inj h
  change p.1.1.val=q.1.1.val at a
  unfold Y step at b
  have t : row T p.1 = row T q.1 := by
    rcases lt_trichotomy (row T p.1) (row T q.1) with t|t|t
    · have v := Nat.mul_le_mul_left (8*2^m) (Nat.succ_le_of_lt t)
      rw [Nat.mul_succ] at v
      omega
    · exact t
    have v := Nat.mul_le_mul_left (8*2^m) (Nat.succ_le_of_lt t)
    rw [Nat.mul_succ] at v
    omega
  rw [t] at b
  apply Prod.ext _ (Fin.ext (by omega))
  apply Prod.ext (Fin.ext a)
  apply Fin.ext
  unfold row at t
  split_ifs at t <;> omega

structure Prefix (k m : ℕ) where
  lineNo : Axis k
  len : Fin (m+1)
  code : Fin (2^len.val)

def strip (T : Finset (Site k)) (q : Prefix k m) (p : Child k m) :=
  p.1 ∈ line q.lineNo ∩ T ∧ p.2.val / 2^(m-q.len.val)=q.code.val

def band (q : Prefix k m) := 2^(m-q.len.val)
def slope (q : Prefix k m) := step m*q.lineNo.1.val
def intercept (q : Prefix k m) := step m*q.lineNo.2.val + (2*q.code.val+1)*band q

theorem band_pos (q : Prefix k m) : 0 < band q := by unfold band;positivity

theorem span (q : Prefix k m) : (q.code.val+1)*band q ≤ 2^m := by
  apply le_trans (Nat.mul_le_mul_right _ (Nat.succ_le_of_lt q.code.isLt))
  unfold band
  rw [← pow_add,Nat.add_sub_of_le (Nat.le_of_lt_succ q.len.isLt)]

theorem exact_strip (T : Finset (Site k)) (q : Prefix k m) (p : Child k m) :
    strip T q p ↔
      slope q*X p + intercept q < Y T p + band q ∧
      Y T p < slope q*X p + intercept q + band q := by
  have b := band_pos q
  have v := span q
  rw [Nat.add_mul,one_mul] at v
  have s : slope q*X p + intercept q =
      step m * height q.lineNo p.1.1 + (2*(q.code.val*band q)+band q) := by
    unfold slope X height intercept
    ring
  rw [s,strip,←row_on]
  change _ ∧ p.2.val / band q = q.code.val ↔ _
  have e : p.2.val/band q=q.code.val ↔
      q.code.val*band q ≤ p.2.val ∧ p.2.val < q.code.val*band q+band q := by
    rw [←Nat.succ_mul,←Nat.div_lt_iff_lt_mul b,←Nat.le_div_iff_mul_le b]
    omega
  rw [e,Y]
  rcases lt_trichotomy (row T p.1) (height q.lineNo p.1.1) with l|l|l
  · have g := Nat.mul_le_mul_left (step m) (Nat.succ_le_of_lt l)
    rw [Nat.mul_succ] at g
    unfold step at g ⊢
    omega
  · rw [l]
    omega
  have g := Nat.mul_le_mul_left (step m) (Nat.succ_le_of_lt l)
  rw [Nat.mul_succ] at g
  unfold step at g ⊢
  omega

end Lattice

end
end EpsNets3D.Transversals.Lines
