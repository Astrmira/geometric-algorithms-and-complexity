module

public import EpsNetsAnalysis.Transversals.Remaining.BandRotate
public import EpsNetsAnalysis.Transversals.Remaining.BandDensity

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t r q : ℕ} [NeZero M] [NeZero t] {F : Index M t → Pt} {w : Index M t → ℝ}

def totals (w : Index M t → ℝ) (i : Fin M) := ∑ a : Fin t, w (i,a)
def jointWt (w : Index M t → ℝ) (i j : Fin M) (a : Fin t) := w (i,a) + w (j,a)

theorem Board.complements (p : Board F) (z : Weights F r w) (hr : 0 < r)
    {i j : Fin M} (n : i ≠ j) {l u v y : Fin t} (a : l ≤ u) (b : v ≤ y)
    (f : #(Icc l u) + #(Icc v y) + r = 2*t) :
    1 + (∑ x ∈ Icc l u, w (i,x)) + (∑ x ∈ Icc v y, w (j,x)) ≤ totals w i + totals w j := by
  have ct (A : Finset (Fin t)) : #A ≤ t := by simpa using card_le_univ A
  have e : t - #(Icc l u) + (t - #(Icc v y)) = r := by
    have := ct (Icc l u)
    have := ct (Icc v y)
    omega
  obtain ⟨B,g⟩ := p.joint n a b (by omega)
  have s := z B (by rw [g,joint_size n,e])
  rw [g,sum_union (strip_disjoint n _ _),strip_sum,strip_sum] at s
  unfold totals
  linarith [sum_add_sum_compl (Icc l u) (fun x => w (i,x)),
    sum_add_sum_compl (Icc v y) (fun x => w (j,x))]

theorem Board.weight_window (p : Board F) (z : Weights F r w) (hr : 0 < r)
    {i j : Fin M} (n : i ≠ j) (a : 2 ≤ q) (b : q ≤ t) (f : q+r = 2*t) (s : Fin t) :
    2 + ∑ x ∈ window s q, jointWt w i j x ≤ 2 * (totals w i + totals w j) := by
  obtain ⟨l,u,v,y,e,g,d,h,k⟩ := split_window s a b
  rw [← h,sum_union d]
  simp only [jointWt,sum_add_distrib]
  have u1 := p.complements z hr n e g (by omega)
  have u2 := p.complements z hr n.symm e g (by omega)
  linarith only [u1,u2]

theorem Board.weight_pair (p : Board F) (z : Weights F r w) (lo : t ≤ r) (hi : r ≤ 2*t-2)
    {i j : Fin M} (n : i ≠ j) :
    2*(t:ℝ) ≤ r * (totals w i + totals w j) := by
  have ht := NeZero.pos t
  let q := 2*t-r
  have a : 2 ≤ q := by unfold q;omega
  have b : q ≤ t := by unfold q;omega
  have f : q+r = 2*t := by unfold q;omega
  have x := sum_le_sum (s:=univ) (fun s _ => p.weight_window z ((NeZero.pos t).trans_le lo)
    n a b f s)
  rw [sum_add_distrib,window_average a b,sum_const,sum_const,card_univ,Fintype.card_fin,
    nsmul_eq_mul,nsmul_eq_mul] at x
  have e : (q:ℝ)+r = 2*t := by exact_mod_cast f
  rw [show ∑ a, jointWt w i j a = totals w i + totals w j by
    simp [jointWt,totals,sum_add_distrib]] at x
  linarith [congrArg (fun v : ℝ => v*(totals w i + totals w j)) e]

end
end EpsNets3D.Transversals.Bands
