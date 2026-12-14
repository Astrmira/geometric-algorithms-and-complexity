module

public import EpsNetsAnalysis.Transversals.Polar16.Cluster
public import EpsNetsAnalysis.Transversals.Fusion16.Place

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


variable [Fintype I] [Fintype J]

def regroup (e : I ↪ Fin n) (x : I → ℝ) (y : J ≃ Fin n) (j : J) : ℝ :=
  Fusion16.place e x (y j)

theorem regroup_dot (e : I ↪ Fin n) (x z : I → ℝ) (y : J ≃ Fin n) :
    dot (regroup e x y) (regroup e z y) = dot x z := by
  rw [←Fusion16.place_inner e,inner_sum]
  exact Equiv.sum_comp y (fun i => Fusion16.place e x i*Fusion16.place e z i)

theorem unit_cloud (J : Type) [Fintype J] (g : d ≤ Fintype.card J) :
    ∃ (X : Type) (_ : Fintype X) (P : X → J → ℝ), Fintype.card X = kiss (Space d) ∧
      (∀ x, dot (P x) (P x) = 1) ∧ ∀ x y,x ≠ y → margin (P x) (P y) ≤ 0 := by
  obtain ⟨S,h,a⟩ := kissing_config (Space d)
  obtain ⟨e⟩ : Nonempty (Fin d ↪ Fin (Fintype.card J)) :=
    Function.Embedding.nonempty_of_card_le (by simpa)
  let R (v : ↥S) (i : Fin d) : ℝ := v.val i
  let P (v : ↥S) := regroup e (R v) (Fintype.equivFin J)
  have b (v w : ↥S) : dot (P v) (P w) = inner ℝ v.val w.val := by
    unfold P
    rw [regroup_dot,inner_sum];rfl
  have c (v : ↥S) : dot (P v) (P v) = 1 := by
    rw [b,real_inner_self_eq_norm_sq,h.unit v.val v.property,one_pow]
  refine ⟨↥S,inferInstance,P,by rwa [Fintype.card_coe],c,?_⟩
  intro v w t
  have j := h.sep _ v.property _ w.property (Subtype.val_injective.ne t)
  have k := pow_le_pow_left₀ zero_le_one j 2
  rw [dist_eq_norm,norm_sub_sq_real,h.unit _ v.property,h.unit _ w.property] at k
  rw [margin,c,b]
  linarith

theorem coordinate_norm {v : I → ℝ} (u : dot v v ≤ 1) (i : I) :
    |v i| ≤ 1 := by
  have h := (single_le_sum (s:=univ) (f:=fun j => v j*v j)
    (fun _ _ => mul_self_nonneg _) (mem_univ i)).trans u
  rw [abs_le]
  constructor <;> nlinarith

def slice (P : I × J → ℝ) (i : I) (j : J) := P (i,j)

theorem slice_dot (P Q : I × J → ℝ) :
    dot P Q = ∑ i,dot (slice P i) (slice Q i) := by
  rw [dot,Fintype.sum_prod_type]
  rfl

theorem slice_le (P : I × J → ℝ) (i : I) :
    dot (slice P i) (slice P i) ≤ dot P P := by
  rw [slice_dot]
  exact single_le_sum (f:=fun j => dot (slice P j) (slice P j))
    (fun j _ => dot_self_nonneg _) (mem_univ _)

theorem heavy [Nonempty I] (P : I × J → ℝ) (p : dot P P = 1) :
    ∃ i, 1/(Fintype.card I:ℝ) ≤ dot (slice P i) (slice P i) := by
  have t : 0 < (Fintype.card I:ℝ) := by positivity
  by_contra! u
  have a := sum_lt_sum_of_nonempty (s:=univ) univ_nonempty (fun i _ => u i)
  rw [←slice_dot,p,sum_const,card_univ,nsmul_eq_mul,mul_one_div,div_self t.ne'] at a
  exact (lt_irrefl _ a)

end
end EpsNets3D.Transversals.Polar16
