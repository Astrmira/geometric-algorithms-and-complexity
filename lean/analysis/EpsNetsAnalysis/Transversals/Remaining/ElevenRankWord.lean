module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenStart

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

-- 高位在前的真值字，前缀的比较不受后缀影响。
def rankWord (P : ℕ → Prop) : ℕ → ℕ
  | 0 => 0
  | n+1 => 2 * rankWord P n + if P n then 1 else 0

def Agree (P Q : ℕ → Prop) (k : ℕ) := ∀ i, i < k → (P i ↔ Q i)

variable {P Q : ℕ → Prop} {k : ℕ}

theorem rank_lt (P : ℕ → Prop) (n : ℕ) : rankWord P n < 2^n := by
  induction n with
  | zero => simp [rankWord]
  | succ n ih =>
    rw [rankWord,pow_succ]
    split <;> omega

theorem rank_agree (h : Agree P Q k) : rankWord P k = rankWord Q k := by
  induction k with
  | zero => rfl
  | succ k ih =>
    have pre : Agree P Q k := fun i hi => h i (by omega)
    rw [rankWord,rankWord,ih pre,h k (by omega)]

theorem rank_pre (h : rankWord Q n ≤ rankWord P n) (l : k ≤ n) :
    rankWord Q k ≤ rankWord P k := by
  induction n with
  | zero =>
    have : k = 0 := by omega
    rwa [this]
  | succ n ih =>
    rcases Nat.eq_or_lt_of_le l with rfl|s
    · exact h
    apply ih _ (by omega)
    rw [rankWord,rankWord] at h
    split at h <;> split at h <;> omega

theorem rank_first (h : rankWord Q n ≤ rankWord P n)
    (e : Agree P Q k) (l : k < n) (q : Q k) : P k := by
  by_contra p
  have g := rank_pre h (show k+1 ≤ n from l)
  rw [rankWord,rankWord,rank_agree e,ite_eq_left q,ite_eq_right p] at g
  omega

def wordAt (v : I → Space 4) (f : ℕ → I) (m : ℕ) (W : ℕ → ℕ) (k : ℕ) : Prop :=
  Face v ((pick (m+2) (W k)).image f)

def Best (v : I → Space 4) (f : ℕ → I) (m : ℕ) (W : ℕ → ℕ) (n : ℕ) : Prop :=
  ∀ p t, Start v p t m → rankWord (wordAt v p m W) n ≤ rankWord (wordAt v f m W) n

variable {W : ℕ → ℕ}

omit [Fintype I] in
theorem word_agree (v : I → Space 4) (W : ℕ → ℕ) (e : ∀ i, i < m+2 → f i = f' i) :
    wordAt v f m W = wordAt v f' m W := by
  funext k
  unfold wordAt
  rw [show (pick (m+2) (W k)).image f = (pick (m+2) (W k)).image f' from
    image_congr (fun i hi => e i (mem_pick.mp hi).1)]

theorem Start.best (w : Start v f s m) (W : ℕ → ℕ) (n : ℕ) :
    ∃ p t, Start v p t m ∧ Best v p m W n := by
  let A := (range (2^n)).filter (fun j => ∃ p t, Start v p t m ∧ rankWord (wordAt v p m W) n = j)
  have valid (p t) (h : Start v p t m) : rankWord (wordAt v p m W) n ∈ A :=
    mem_filter.mpr ⟨mem_range.mpr (rank_lt _ _),p,t,h,rfl⟩
  obtain ⟨k,hk,l⟩ := A.exists_max_image id ⟨_,valid f s w⟩
  obtain ⟨p,t,h,rfl⟩ := (mem_filter.mp hk).2
  exact ⟨p,t,h,fun _ _ x => l _ (valid _ _ x)⟩

end
end EpsNets3D.Transversals.Eleven
