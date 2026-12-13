module

public import EpsNetsAnalysis.Transversals.Dual.Count
public import EpsNetsAnalysis.Transversals.Dual.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS TwoB.Upper
variable {V : Type} {M : V → ℝ → Prop} {C : Charts V} {E : V → Ell} {p : ℝ → Pt}
  {S U : Finset ℝ} {I J K : Finset V} {i j : V} {x y z : ℝ} {L : ℕ}

def Together (C : Charts V) (i : V) (x y : ℝ) :=
  C.u (C.height i) x = C.u (C.height i) y ∧ C.v (C.height i) x = C.v (C.height i) y

structure Arcs (C : Charts V) (E : V → Ell) (p : ℝ → Pt) (M : V → ℝ → Prop) : Prop where
  coord : ∀ x, (p x).1 = x
  tie : ∀ i x y, M i x → M i y → ∀ a, C.height i ≤ a →
    C.u a x = C.u a y ∧ C.v a x = C.v a y
  low : ∀ a x y, x < y → C.u a x ≤ C.u a y
  high : ∀ a x y, C.v a x < C.v a y → slope (p x) < slope (p y)
  norm : ∀ i, Ratio (E i)
  inside : ∀ i x, M i x → radialSq (E i) (p x) < 1
  region : ∀ i x y, M i x → Together C i x y →
    Safe (E i) (p y) ∧ (¬ M i y → 1 < radialSq (E i) (p y))
  nearby : ∀ i j x y, M i x → M j y → C.height i = C.height j → Together C i x y →
    (E j).cy-(E i).cy ≤ (E i).b/8
  apart : ∀ i j x y, M i x → M j y → C.height j < C.height i → 272*(E j).a ≤ (E i).a

theorem Arcs.down (a : Arcs C E p M) (b : Flat C (C.height i) U)
    (u : x ∈ U) (v : y ∈ U) (l : x < y)
    {t : ℤ} (g : C.v t x < C.v t y) (s : M i y) : M i x := by
  by_contra q
  obtain ⟨f,h⟩ := a.region _ _ _ s (b y v x u)
  exact below (a.norm i) f (a.region i y y s ⟨rfl,rfl⟩).1
    (by rwa [a.coord,a.coord]) (a.high _ _ _ g) (a.inside _ _ s) (h q)

theorem Arcs.gap (a : Arcs C E p M) (b : Above C K J U) (t : ℤ)
    (u : ∀ i ∈ J, C.height i = t) (v : Flat C t U) : Gap M K J U := by
  intro i r j s x f y g z h l m e n d o w
  by_contra q
  have v' : Flat C (C.height j) U := by rwa [u j s]
  have v0 := (b i r).1
  have w1 : Beats (E j) (E i) (p x) := ⟨(a.region _ _ _ e ⟨rfl,rfl⟩).1,
    (a.region _ _ _ d (v0 y g x f)).1,a.inside _ _ e,(a.region _ _ _ d (v0 y g x f)).2 n⟩
  have w2 : Beats (E i) (E j) (p y) := ⟨(a.region _ _ _ d ⟨rfl,rfl⟩).1,
    (a.region _ _ _ e (v' x f y g)).1,a.inside _ _ d,(a.region _ _ _ e (v' x f y g)).2 q⟩
  have w3 : Beats (E j) (E i) (p z) := ⟨(a.region _ _ _ o ⟨rfl,rfl⟩).1,
    (a.region _ _ _ d (v0 y g z h)).1,a.inside _ _ o,(a.region _ _ _ d (v0 y g z h)).2 w⟩
  exact peak_gap (a.norm j) (a.norm i) (a.apart i j y x d e ((b i r).2 _ s))
    w1.1 w2.2.1 w3.1 w1.2.1 w2.1 w3.2.1 (by rwa [a.coord,a.coord])
    (by rwa [a.coord,a.coord]) w1.above w2.above w3.above

end
end EpsNets3D.Transversals.Dual
