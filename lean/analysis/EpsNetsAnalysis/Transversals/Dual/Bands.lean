module

public import EpsNetsAnalysis.Transversals.Dual.Model

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS TwoB.Upper
variable {V : Type} {M : V → ℝ → Prop} {C : Charts V} {E : V → Ell} {p : ℝ → Pt}
  {S U : Finset ℝ} {I J K : Finset V} {i j : V} {x y z : ℝ} {L : ℕ}

def side (E : V → Ell) (i : V) (x : ℝ) := decide ((E i).cx ≤ x)

theorem Arcs.alt (a : Arcs C E p M)
    (common : ∀ i ∈ J, ∀ j ∈ J, ∀ x y, M i x → M j y → Together C i x y)
    (t : ℤ) (u : ∀ i ∈ J, C.height i = t) {f : ℝ → V}
    (r : Reads J id M M S f) : Three (fun x => (f x,side E (f x) x)) S := by
  have own (x) (b : x ∈ S) : M (f x) x ∧ ∀ y ∈ S, f y ≠ f x → ¬M (f y) x := by
    obtain ⟨_,z,e,h⟩ := r x b
    change z = x at e
    subst z
    exact h
  have best (x) (b : x ∈ S) (y) (c : y ∈ S) (n : f x ≠ f y) :
      Beats (E (f x)) (E (f y)) (p x) := by
    have h := (own x b).1
    have g := (own y c).1
    obtain ⟨v,w⟩ := a.region _ _ _ g (common _ (r y c).1 _ (r x b).1 _ _ g h)
    exact ⟨(a.region _ _ _ h ⟨rfl,rfl⟩).1,v,a.inside _ _ h,w ((own x b).2 y c n.symm)⟩
  intro x b y c z d w e v g l m n o ne h k q
  change (f x,side E (f x) x) = (f z,side E (f z) z) at h
  have h1 : f x = f z := congrArg Prod.fst h
  have h2 : f y = f w := congrArg Prod.fst k
  have h3 : f z = f v := congrArg Prod.fst q
  have diff : f x ≠ f y := by
    intro eq
    apply ne
    apply Prod.ext eq
    change side E (f x) x = side E (f y) y
    have hh : side E (f x) x = side E (f z) z := congrArg Prod.snd h
    rw [←h1] at hh
    rw [←eq]
    unfold side at hh ⊢
    by_cases f0 : (E (f x)).cx ≤ x
    · simp [f0,f0.trans l.le]
    have f1 : ¬ (E (f x)).cx ≤ z := by intro e;simp [e,f0] at hh
    simp [f0,show ¬ (E (f x)).cx ≤ y from fun e => f1 (e.trans m.le)]
  have tag : side E (f x) x = side E (f x) v := by
    have j : side E (f x) x = side E (f v) v := congrArg Prod.snd (h.trans q)
    rwa [←h3,←h1] at j
  have j := (r _ b).1
  have f0 := (r _ c).1
  have near := a.nearby _ _ _ _ (own x b).1 (own y c).1
    ((u _ j).trans (u _ f0).symm) (common _ j _ f0 _ _ (own x b).1 (own y c).1)
  have z0 := best z d y c (by rwa [←h1])
  have w0 := best w e x b (by rw [←h2];exact diff.symm)
  have v0 := best v g y c (by rwa [←h3,←h1])
  rw [←h1] at z0
  rw [←h2] at w0
  rw [←h3,←h1] at v0
  exact tag_no_five near (by rw [a.coord,a.coord];exact tag) (by rwa [a.coord,a.coord])
    (by rwa [a.coord,a.coord]) (by rwa [a.coord,a.coord]) (by rwa [a.coord,a.coord])
    (best x b y c diff) (best y c x b diff.symm) z0 w0 v0

theorem Arcs.good [Fintype V] (a : Arcs C E p M) (i : ℕ)
    (r : 4*Fintype.card V+1 ≤ ack i 3) : Good C M (104*(i+1)) := by
  refine ⟨a.tie,a.low,fun _ _ f _ s _ q l _ g => a.down f s q l g,fun _ _ _ h => a.gap h,?_⟩
  intro J U w t u b
  have z : 4*J.card+1 ≤ ack i 3 := by have := card_le_univ J;omega
  apply from_side i J M (side E) z
  have common : ∀ i ∈ J, ∀ j ∈ J, ∀ x y, M i x → M j y → Together C i x y := by
    intro k h j g x y l m
    obtain ⟨x',e,n⟩ := w k h
    obtain ⟨y',v,o⟩ := w j g
    obtain ⟨t1,t2⟩ := a.tie k x x' l n t (u k h).le
    obtain ⟨s1,s2⟩ := a.tie j y' y o m t (u j g).le
    unfold Together
    rw [u k h,t1,t2,←s1,←s2]
    exact b x' e y' v
  exact fun _ _ h => a.alt common t u h

end
end EpsNets3D.Transversals.Dual
