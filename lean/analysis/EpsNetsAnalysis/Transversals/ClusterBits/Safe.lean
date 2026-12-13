module

public import EpsNetsAnalysis.Transversals.ClusterBits.Movement

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}


variable {z : Triple}

theorem Good.off (h : Good s δ) (i : Label) (r : Row)
    (b : 0 < denAt δ r z.2.1 z.2.2) :
    diff (centerAt s δ i z.1) (targetAt s δ r z.2.1 z.2.2) =
      ratioAt s δ i r z * power (pert r z.2.1 z.2.2) (shift i z.1) :=
  by
    have t := primal_ne s h.pos.le (shift i z.1)
    unfold centerAt targetAt ratioAt denAt
    rw [polarity _ _ t]
    rw [direct h.width b]
    ring

theorem Good.coeff (e : Good s δ) (i : Label) (r : Row) :
    ContinuousAt (ratioAt s δ i r) 0 := by
  have v : denAt δ r 0 0 ≠ 0 := by rw [denAt,pert_zero];exact (e.den r).ne'
  exact (continuousAt_const.div (cont_den δ r (f:=fun z => z.2.1) (g:=fun z => z.2.2)
      (by fun_prop) (by fun_prop)) v).div
    ((cont_shift (f:=fun z => z.1) (by fun_prop) s δ i).norm.pow 2)
      (pow_ne_zero 2 (norm_ne_zero_iff.mpr (primal_ne _ e.pos.le _)))

theorem Good.pos_ratio (e : Good s δ) (i : Label) (r : Row) :
    0 < ratioAt s δ i r 0 := by
  simp only [ratioAt,denAt,Prod.fst_zero,Prod.snd_zero,pert_zero]
  exact div_pos (div_pos e.pos (e.den _)) (sq_pos_of_pos (norm_pos_iff.mpr
    (primal_ne _ e.pos.le _)))

structure Safe (s δ : ℝ) (z : Triple) : Prop where
  den : ∀ r,0 < denAt δ r z.2.1 z.2.2
  tip : ∀ i r, z.2.2 < ratioAt s δ i r z*tiltAt i r
  group : ∀ i j, z.2.2^3 < diff (centerAt s δ i z.1) (centerAt s δ j z.2.1)
  back : ∀ r i,diff (targetAt s δ r z.2.1 z.2.2) (centerAt s δ i z.1) < -(z.2.2^3)
  opposite : ∀ r t, side r ≠ side t →
    diff (targetAt s δ r z.1 z.2.2) (targetAt s δ t z.2.1 z.2.2) < -(z.2.2^3)
  test : ∀ i r, ¬contact r i →
    if full r i then diff (centerAt s δ i z.1) (targetAt s δ r z.2.1 z.2.2) < -(z.2.2^3)
    else z.2.2^3 < diff (centerAt s δ i z.1) (targetAt s δ r z.2.1 z.2.2)
  small : ∀ i,z.2.2*‖centerAt s δ i z.1‖ < 1
  bounded : ∀ r,z.2.2*‖targetAt s δ r z.2.1 z.2.2‖ < 1

end
end EpsNets3D.Transversals.Cluster
