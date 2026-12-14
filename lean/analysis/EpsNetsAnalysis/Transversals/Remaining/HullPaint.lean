module

public import EpsNetsAnalysis.Transversals.Remaining.HullExtreme

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

variable {v : I → Space 3} {V : Finset I}

def pairTop (v : I → Space 3) (V : Finset I) (i k : I) :=
  ∃ a : Score, ∀ l ∈ V, l ≠ i → l ≠ k → a (v l) < a (v i) ∧ a (v l) < a (v k)

def Paint (v : I → Space 3) (V : Finset I) (c : I → Fin 4) :=
  ∀ i ∈ V, ∀ k ∈ V, i ≠ k → pairTop v V i k → c k ≠ c i

def ShortColors (v : I → Space 3) :=
  ∀ V : Finset I, V.card ≤ 13 → points v V = V → ∃ c, Paint v V c

theorem exposed (v : I → Space 3) (S : Finset I) : points v (points v S) = points v S := by
  apply Subset.antisymm (points_sub ..)
  exact fun _ e => points_mono (points_sub ..) _ e e

variable [Fintype I]

theorem Paint.mixed {c : I → Fin 4} (h : Paint v V c) (s : SeenBy R v)
    (e : Function.Injective v) : Mixed R V c := by
  rintro j ⟨i,h1,s1,k,h2,ne,s2⟩
  obtain ⟨a,g,q⟩ := s.ranked e j
  obtain ⟨u,hu,d⟩ := exists_max_image V (fun l => a (v l)) ⟨i,h1⟩
  have rem : ∃ b ∈ V.erase u, R b j := by
    by_cases w : i = u
    · subst u
      exact ⟨k,mem_erase.mpr ⟨ne,h2⟩,s2⟩
    exact ⟨i,mem_erase.mpr ⟨w,h1⟩,s1⟩
  obtain ⟨b,m,l⟩ := rem
  obtain ⟨w,hw,f⟩ := exists_max_image (V.erase u) (fun r => a (v r)) ⟨b,m⟩
  obtain ⟨wn,y⟩ := mem_erase.mp hw
  refine ⟨u,hu,q i u s1 (d _ h1),w,y,q b w l (f _ m),h u hu w y wn.symm ⟨a,?_⟩⟩
  intro z hz nu nw
  exact ⟨lt_of_le_of_ne (d _ hz) (fun r => nu (g r)),
    lt_of_le_of_ne (f _ (mem_erase.mpr ⟨nu,hz⟩)) (fun r => nw (g r))⟩

theorem ShortColors.initial (h : ShortColors v) (s : SeenBy R v) (e : Function.Injective v)
    (p : Law I) (m : ℕ) (lo : 1 ≤ m) (hi : m ≤ 13) :
    paid R p m ≤ init m ((s.shell e).mean p) (usefulMass R p) := by
  apply (s.shell e).initial p m lo hi
  intro S b
  obtain ⟨c,t⟩ := h (points v S) ((card_le_card (points_sub ..)).trans b) (exposed v S)
  exact ⟨c,t.mixed s e⟩

end
end EpsNets3D.Transversals.Records
