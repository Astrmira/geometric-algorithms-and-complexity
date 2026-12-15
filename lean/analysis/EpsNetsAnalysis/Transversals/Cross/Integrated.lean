module

public import EpsNetsAnalysis.Transversals.Cross.Regime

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

variable {U : ℕ → I → γ} {V : ℕ → I → ζ} {z z' : I → ℝ}

open Raffle Shallow
variable [DecidableEq I] {W C q h : ℝ} {S : J → Finset I} {Y₀ : Finset J}
  {P : I → Test d} {L : ℕ} {Y₁ : ℕ → Finset J}


variable [Fintype I] [DecidableEq J]

def rate (d : ℕ) (q C : ℝ) := q*(1044*C+427200*d)

/-- 每个频带可有不同查询与标记，计费和四角估计均在同一组标号上完成。 -/
theorem integrated (r : Regime N D L M K W q h) (m : X.card ≤ N)
    (dim : 4 ≤ d) (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (S j))
    (c : 0 ≤ C) (g : Mesh X F H U V)
    (a : ∀ i ∈ range L,Family X F H U V z z' D K S (Y₁ i) i C h q) :
    Budget S Y₁ L M (rate d q C*X.card*D^2) := by
  let E := failSet X (typical N D X F H U V z z' K)
  have e : E ⊆ X := fun _ v => (failure.mp v).1
  have b := r.outside ((card_le_card e).trans m) dim y (r.small g m z z')
  obtain ⟨n,k,o,t,δ,sch⟩ := r.clock
  have l (i : ℕ) (_ : i ∈ range L) : levelAt N i ≤ D :=
    (sub_le_self _ (mul_nonneg (Nat.cast_nonneg _) (log_nonneg (by norm_num)))).trans r.span
  have p := r.scale
  have f : Budget S (fun i => thin (Y₁ i) S E i q) L M
      ((2*q)*(522*C+212800*d)*X.card*D^2) :=
    integral (P:=P) sch r.cap (natural_levels (log N) L) l
      (fun x _ => safe_law N D X F H sch.base x) r.levels r.nonempty (r.local m)
      c (by positivity) r.overhead r.buffer dim
      (fun i u j v => y _ u _ (mem_filter.mp v).1)
      (fun i u => (a i u).batch g.coarse p r.thin r.height)
  refine (b.union f).mono ?_ (by rw [rate];ring_nf;exact le_rfl)
  intro i _ j h
  rcases le_total (2^i/(4*q)) ((S j ∩ E).card:ℝ) with v|v
  · exact mem_union_left _ (mem_filter.mpr ⟨h,v⟩)
  exact mem_union_right _ (mem_filter.mpr ⟨h,v⟩)

end
end EpsNets3D.Transversals.Cross
