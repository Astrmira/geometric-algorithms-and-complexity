module

public import EpsNetsAnalysis.Transversals.Cross.Mark
public import EpsNetsAnalysis.Transversals.TimeGrid.Integral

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


structure Family (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (U : ℕ → I → γ) (V : ℕ → I → ζ) (z z' : I → ℝ) (D : ℕ) (K : ℝ)
    (S : J → Finset I) (Y₀ : Finset J) (i : ℕ) (C h q : ℝ) : Prop where
  data : ∃ (A : J → Finset I) (f : J → I → ℕ),Windows S Y₀ A f (C*X.card) h ∧
    ∀ j ∈ Y₀,2^i/q ≤ (A j).card ∧ ((S j).card:ℝ) ≤ 2*2^i ∧
      Walk X F H U V z z' D K (f j) (A j) (S j)

theorem retain_count {Y S : Finset I} {Z : I → Prop} {f : I → ℕ}
    (m : ∀ x ∈ Y,f x < D) (a : Y ⊆ S) (b : Y ⊆ X) (e : 0 < q) (p : 4*q*D ≤ exp W)
    (c : 2^i/q ≤ (Y.card:ℝ)) (v : ((S ∩ failSet X Z).card:ℝ) ≤ 2^i/(4*q)) :
    2^i/(2*q) ≤ ((kept Y Z f (2^i/exp W)).card:ℝ) := by
  have r := retain (P:=Z) (w:=2^i/exp W) m (by positivity) a b
  have u : (D:ℝ)*(2^i/exp W) ≤ 2^i/(4*q) := by
    rw [←mul_div_assoc,div_le_div_iff₀ (by positivity) (by positivity)]
    linarith only [mul_le_mul_of_nonneg_left p (show (0:ℝ) ≤ 2^i by positivity)]
  have t : (2:ℝ)^i/q = 2^i/(2*q)+2^i/(4*q)+2^i/(4*q) := by field_simp;ring
  linarith only [r,c,v,u,t]

def thin (Y₀ : Finset J) (S : J → Finset I) (E : Finset I) (i : ℕ) (q : ℝ) :=
  Y₀.filter fun j => ((S j ∩ E).card:ℝ) ≤ 2^i/(4*q)

theorem Family.batch (r : Family X F H U V z z' D K S Y₀ i C h q)
    (g : Grid X F H) (e : 0 < q) (p : 4*q*D ≤ exp W) (l : 4*K+log 2 ≤ W) :
    Batch X (safe N D X F H K) S
      (thin Y₀ S (failSet X (typical N D X F H U V z z' K)) i q)
      D K W (levelAt N i) (C*X.card) h (2^i/(2*q)) := by
  obtain ⟨A,f,u,y⟩ := r.data
  let Z := typical N D X F H U V z z' K
  refine ⟨fun j => kept (A j) Z (f j) (2^i/exp W),f,?_,?_⟩
  · intro w a
    obtain ⟨T,c,d⟩ := u w a
    exact ⟨T,c,fun j m b => (d j (mem_filter.mp m).1 b).restrict
      (fun _ v => (kept_in.mp v).1)⟩
  intro j m
  obtain ⟨n,v⟩ := mem_filter.mp m
  obtain ⟨a,b,c⟩ := y j n
  exact ⟨fun _ t => c.group (kept_in.mp t).1,fun _ t => c.hit (kept_in.mp t).1,
    retain_count c.limit c.hit c.group e p a v,c.mark g l b⟩

end
end EpsNets3D.Transversals.Cross
