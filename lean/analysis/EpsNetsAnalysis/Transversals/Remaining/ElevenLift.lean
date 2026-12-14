module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenTurn

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

-- 只保留实际存在的严格切割，故可同时微扰任意重合测试平面。
theorem keepCuts (v : I → Space 4) : ∃ z : I → Space 4, General z univ ∧
    ∀ S, Cut v S → Cut z S := by
  let J := {S : Finset I // Cut v S}
  have cs (j : J) : ∃ p : Plane, (∀ i ∈ j.val, 0 < val v p i) ∧
      ∀ i, i ∉ j.val → val v p i < 0 := j.property
  choose p hp hn using cs
  obtain ⟨z,g,h⟩ := FreeSites.preserve v (fun j => eval (p j)) (fun _ => eval_ct _)
  refine ⟨z,g,fun S c => ⟨p ⟨S,c⟩,?_,?_⟩⟩
  · exact fun i hi => (h i ⟨S,c⟩).1 (hp ⟨S,c⟩ i hi)
  exact fun i hi => (h i ⟨S,c⟩).2 (hn ⟨S,c⟩ i hi)

omit [Fintype I] in
theorem single_face (h : Cut v {x}) : Face v {x} := by
  obtain ⟨a,hp,hn⟩ := h
  refine ⟨a - const (val v a x),fun i hi => ?_,fun i hi => ?_⟩
  · rw [mem_singleton.mp hi,val_sub,val_const,sub_self]
  rw [val_sub,val_const]
  exact sub_neg.mpr ((hn _ hi).trans (hp _ (mem_singleton_self _)))

def Obstruction : Prop :=
  ∀ {J : Type} [Fintype J] (v : J → Space 4), Hull v → Covered v → False

def convex_free (v : I → Space 4) (S : Finset I) :=
  ∀ T ⊆ S, T.card = 3 → ¬ Cut v T

theorem real_four (o : Obstruction) (v : I → Space 4) (n : Fintype.card I = 11)
    (extreme : ∀ i, Face v {i}) : ∃ S : Finset I, S.card = 4 ∧ convex_free v S := by
  obtain ⟨z,g,p⟩ := keepCuts v
  have h : Hull z := ⟨n,g,fun i => single_face (p _ (extreme i).cut)⟩
  by_contra! bad
  apply o z h
  intro S hs
  have u := bad S hs
  unfold convex_free at u
  push Not at u
  obtain ⟨T,k,t,c⟩ := u
  exact ⟨T,k,t,p T c⟩

def parabola (x : Point) : Space 4 := WithLp.toLp 2 ![x.1,x.2.1,x.2.2,sq x]

theorem lift_plane {g : Point → ℝ} (h : Lift g) :
    ∃ a : Plane, ∀ p, eval a (parabola p) = g p := by
  obtain ⟨a,b,c,d,e,H⟩ := h
  refine ⟨(WithLp.toLp 2 ![a,b,c,d],e),fun p => ?_⟩
  rw [H p]
  simp [parabola,eval,EuclideanSpace.inner_eq_star_dotProduct,dotProduct,Fin.sum_univ_succ]
  ring

def lifted (A : Finset Point) (x : A) := parabola x.val

theorem lift_vertex (A : Finset Point) (x : A) : Face (lifted A) {x} := by
  let g := fun p => -sq (p - x.val)
  have l : Lift g := by
    refine ⟨2*x.val.1,2*x.val.2.1,2*x.val.2.2,-1,-sq x.val,fun p => ?_⟩
    simp [g,sq]
    ring
  obtain ⟨a,h⟩ := lift_plane l
  refine ⟨a,fun i hi => ?_,fun i hi => ?_⟩
  · rw [mem_singleton.mp hi]
    change eval a (parabola x.val) = _
    rw [h];simp [g,sq]
  change eval a (parabola i.val) < _
  rw [h]
  exact neg_neg_of_pos (tangent (fun eq => hi (mem_singleton.mpr (Subtype.ext eq))))

end
end EpsNets3D.Transversals.Eleven
