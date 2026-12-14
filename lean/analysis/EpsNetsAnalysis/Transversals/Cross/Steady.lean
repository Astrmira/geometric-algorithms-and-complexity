module

public import EpsNetsAnalysis.Transversals.Cross.Rare

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}

open TimeGrid
variable {F : ℕ → I → α} {H : ℕ → I → β} {N : ℕ}


theorem Most.steps {P : ℕ → I → Prop} (D : ℕ) (h : ∀ i,Most X K u (P i)) :
    Most X K (D*u) (fun x => ∀ i ∈ range D,P i x) := by
  simpa only [card_range] using Most.each (B:=range D) (A:=P) (fun i _ => h i)

def cap (D : ℕ) (n : ℕ) := min n (D-1)

def view (N D : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β) (x : I) (i j : ℕ) :=
  field N X F H x (cap D i) (cap D j)

theorem cap_in (u : 0 < D) (i : ℕ) : cap D i ∈ range D := by
  rw [mem_range,cap];omega

theorem cap_inc (D : ℕ) (h : i ≤ j) : cap D i ≤ cap D j :=
  min_le_min_right _ h

theorem cap_diff (D : ℕ) (h : i ≤ j) :
    (cap D j:ℝ)-cap D i ≤ (j:ℝ)-i := by
  have t : (cap D j:ℝ)+i ≤ (j:ℝ)+cap D i := by
    exact_mod_cast (show cap D j+i ≤ j+cap D i by unfold cap;omega)
  linarith only [t]

theorem view_eq (N : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β) (x : I)
    (a : i < D) (b : j < D) : view N D X F H x i j = field N X F H x i j := by
  simp [view,cap,min_eq_left (show i ≤ D-1 by omega),min_eq_left (show j ≤ D-1 by omega)]

theorem Grid.steady (r : Grid X F H) (K : ℝ) (u : 0 < D) (m : X.card ≤ N) :
    Most X K (((D:ℝ)^3+D^4)*X.card) (fun x => Surface (view N D X F H x) K) := by
  have s := Most.steps D fun a => Most.steps D fun b => Most.steps D fun c =>
    r.slope K N a b c
  have t := Most.steps D fun a => Most.steps D fun b => Most.steps D fun c =>
    Most.steps D fun d => r.corner K N a b c d
  refine (s.both t).mono ?_ (by ring_nf;exact le_rfl)
  rintro x e ⟨v,w⟩
  have z := cap_in u
  refine ⟨fun a b => lower e m F H _ _,fun _ _ h _ => r.up e (cap_inc D h) _,
    fun _ _ _ h => r.down e (cap_inc D h) _,?_,?_⟩
  · intro a b c h
    exact (v _ (z a) _ (z b) _ (z c) (cap_inc D h)).trans
      (add_le_add_left (cap_diff D h) _)
  intro a b c d h g
  exact w _ (z a) _ (z b) _ (z c) _ (z d) (cap_inc D h) (cap_inc D g)

end
end EpsNets3D.Transversals.Cross
