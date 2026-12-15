module

public import EpsNetsAnalysis.Transversals.DHJ.Ramsey
public import EpsNetsAnalysis.Transversals.DHJ.Shadow

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable {F : Pool (Option A)} {a : A} {γ : ℝ}
  {S : (I → Option A) → Prop} {f : (I → Option A) → ℝ}


variable [Fintype A] [Nonempty A]

def Fibred (A I : Type) [Fintype A] [Nonempty A] (δ θ : ℝ) :=
  ∀ {Y : Type} [Fintype Y] [Nonempty Y] (t : (I → A) → Y → Prop),
    (∀ x,δ ≤ den (t x)) →
      ∃ l : I → Option A,Active l ∧ θ ≤ den (fun y => ∀ a,t (fill a l) y)

theorem fibres (m : Lines A) (p : 0 < δ) :
    ∃ (I : Type) (_ : Fintype I) (θ : ℝ),0 < θ ∧ Fibred A I δ θ := by
  obtain ⟨I,i,θ,u,f⟩ := m.single.common p
  refine ⟨I,i,θ,u,?_⟩
  intro Y _ _ t h
  have b : δ ≤ av (fun y => den (fun x => t x y)) := by
    unfold den
    rw [swap]
    exact av_lower h
  obtain ⟨E,v⟩ := f t b
  let l : Unit → Option A := fun _ => none
  refine ⟨E.lift l,E.active (show Active l from ⟨(),rfl⟩),v.trans ?_⟩
  apply av_le
  intro y
  by_cases r : ∀ x,t (E.read x) y
  · have z : ∀ a,t (fill a (E.lift l)) y := fun a => by rw [E.fill_lift];exact r _
    rw [yes r,yes z]
  rw [no r];exact flag_nn _

theorem rich (b : Fibred A I (δ/2) θ) [Fintype I] (d : 0 < δ)
    (s : Sharp (Vacant (Option A) 0) δ) (p : 0 < ε) (M : Type) [Fintype M] :
    ∃ (Y : Type) (_ : Fintype Y) (S : (Y → Option A) → (M → Option A) → Prop),
      (∀ y,Free (S y)) ∧
      (∀ x,δ-ε ≤ den (fun y => S y x)) ∧
      ∀ x,Active x → θ ≤ den (fun y => shadow (S y) x) := by
  obtain ⟨X,k,h⟩ := ramsey A I M
  have t := size_pos (X → Option A)
  obtain ⟨r,v,u,l⟩ := small_error t (lt_min p (by positivity : 0 < δ/2)) p
  obtain ⟨Y,j,_,⟨S,f,rfl⟩,_,_,g⟩ := s.rows (shut _ _) X v
  have w (x : X → Option A) :
      δ-ε ≤ den (fun y => S (join x y)) ∧ δ/2 ≤ den (fun y => S (join x y)) := by
    have z := g x
    simp only [sub_zero] at z
    unfold den
    exact ⟨by linarith only [z,(lt_min_iff.mp u).1],by linarith only [z,(lt_min_iff.mp u).2]⟩
  let c (x : X → Option A) := decide (θ ≤ den (fun y => ∀ a,S (join (some ∘ fill a x) y)))
  have a : Frequent I c := by
    intro V
    obtain ⟨x,x₀,z⟩ := b (fun x y => S (join (some ∘ V.read x) y))
      (fun x => (w _).2)
    exact ⟨x,x₀,decide_eq_true (by simpa only [Chart.fill_lift] using z)⟩
  obtain ⟨E,e⟩ := h c a
  refine ⟨Y,j,(fun y x => S (join (E.lift x) y)),?_,fun x => (w _).1,?_⟩
  · intro y
    have z := f.sub ((Chart.left y).comp (E.rename some))
    have r : ((Chart.left y).comp (E.rename some)).read=fun x => join (E.lift x) y := by
      funext x;rw [Chart.read_comp,Chart.rename_read,Chart.read,Chart.left_run];rfl
    rw [r] at z
    exact z
  intro x j₀
  have r := of_decide_eq_true (e x j₀)
  simp only [shadow,band,Chart.lift_some,Chart.fill_lift] at r ⊢
  exact r

end
end EpsNets3D.Transversals.DHJ
