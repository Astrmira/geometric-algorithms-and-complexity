module

public import EpsNetsAnalysis.Transversals.Proof17.Barycentric
public import EpsNetsAnalysis.Transversals.Energy.Maximum

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

def Inside (v : A → Space 3) (o : Space 3) (S : Finset A) :=
  ¬∃ a : Score, ∀ i ∈ S, a (v i) < a o

omit [Fintype A] [DecidableEq A] in
theorem Inside.hull (h : Inside v o S) :
    o ∈ convexHull ℝ (v '' (S : Set A)) := by
  by_contra n
  obtain ⟨f,r,m,p⟩ := geometric_hahn_banach_closed_point (convex_convexHull ℝ _)
    (((finite_toSet S).image v).isCompact_convexHull ℝ).isClosed n
  exact h ⟨f.toLinearMap,fun i l =>
    (m _ (subset_convexHull ℝ _ (Set.mem_image_of_mem v l))).trans p⟩

theorem make_mix {I : Type} [Fintype I] (p : I → A) (h : Function.Injective p)
    (c : I → ℝ) (pos : ∀ i, 0 < c i) (n : ∑ i, c i = 1) (l : ∑ i, c i • v (p i) = o) :
    Mix v o (univ.image p) (Function.extend p c (fun _ => 0)) := by
  let w := Function.extend p c (fun _ => 0)
  have off (x) (r : x ∉ Set.range p) : w x = 0 := Function.extend_apply' _ _ _ r
  have on (i) : w (p i) = c i := h.extend_apply _ _ _
  constructor
  · intro a
    rw [← Fintype.sum_of_injective p h (fun i => c i * eval a (v (p i)))
      (fun x => w x * eval a (v x)) (fun i k => by rw [off i k,zero_mul])
      (fun i => by rw [on])]
    simp_rw [FreeSites.eval,mul_add]
    rw [sum_add_distrib,← sum_mul,n,one_mul,← l,_root_.inner_sum]
    simp_rw [inner_smul_right]
  · intro i
    by_cases m : i ∈ Set.range p
    · obtain ⟨j,rfl⟩ := m
      exact (pos j).le.trans_eq (on j).symm
    exact (off i m).ge
  ext i
  simp only [positive,mem_filter,mem_univ,true_and,mem_image]
  by_cases m : i ∈ Set.range p
  · obtain ⟨j,rfl⟩ := m
    exact iff_of_true (by rw [h.extend_apply];apply pos) ⟨j,rfl⟩
  exact iff_of_false (by change ¬0 < w i;rw [off i m];exact lt_irrefl _) m

theorem inside_iff (g : Apart v o) : Inside v o S ↔ ∃ Q ⊆ S, Base v o Q := by
  constructor
  · intro h
    obtain ⟨I,fi,z,c,r,b,w,n,l⟩ := eq_pos_convex_span_of_mem_convexHull h.hull
    choose p a e using fun i => r (Set.mem_range_self (f:=z) i)
    have y : Function.Injective p := fun i j q =>
      b.injective ((e i).symm.trans ((congrArg v q).trans (e j)))
    have t := make_mix p y c w n (show ∑ i, c i • v (p i) = o by simp_rw [e];exact l)
    have u := EpsNets3D.Transversals.Flat.acard b
    rw [finrank_euclideanSpace,Fintype.card_fin] at u
    exact ⟨_,image_subset_iff.mpr fun i _ => a i,le_antisymm
      (by rw [card_image_of_injective _ y,card_univ];exact u) (t.lower g),_,t⟩
  rintro ⟨Q,l,_,w,u⟩ ⟨a,h⟩
  exact u.compare (fun i m => h i (l m))

end
end EpsNets3D.Transversals.Records.Gale
