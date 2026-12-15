module

public import EpsNetsAnalysis.Transversals.Words.Base

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

def samples : Fin 23 → Form := ![
  ⟨1,![0,0,0,0,0],![⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨2,![0,1,0,0,0],![⟨0,-1,0,0⟩,⟨-1,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨3,![0,1,0,0,0],![⟨0,-1,0,0⟩,⟨-2,2,-1,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨3,![0,1,2,0,0],![⟨1,-1,0,0⟩,⟨0,0,0,0⟩,⟨-2,1,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨4,![0,1,0,1,0],![⟨6,-5,6,-1⟩,⟨0,6,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨4,![0,1,0,3,0],![⟨2,-1,0,0⟩,⟨0,2,-1,0⟩,⟨0,0,0,0⟩,⟨-1,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨4,![0,1,2,0,0],![⟨3,-3,1,0⟩,⟨1,0,0,0⟩,⟨-3,2,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨4,![0,1,2,1,0],![⟨3,-2,0,0⟩,⟨2,-1,0,0⟩,⟨-4,4,-1,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨4,![0,1,2,3,0],![⟨2,-2,0,0⟩,⟨-1,2,-1,0⟩,⟨1,-1,0,0⟩,⟨-2,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,0,1,4],![⟨6,-6,5,-1⟩,⟨0,5,-1,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩,⟨0,1,0,0⟩]⟩,
  ⟨5,![0,1,0,3,0],![⟨6,-6,1,0⟩,⟨2,0,-1,0⟩,⟨0,0,0,0⟩,⟨-6,1,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,0,3,1],![⟨7,-7,1,0⟩,⟨-1,7,-6,1⟩,⟨0,0,0,0⟩,⟨-5,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,0,3,4],![⟨3,-2,0,0⟩,⟨1,1,-1,0⟩,⟨0,0,0,0⟩,⟨0,-1,0,0⟩,⟨-4,0,0,0⟩]⟩,
  ⟨5,![0,1,2,0,1],![⟨6,-7,1,0⟩,⟨-2,7,-6,1⟩,⟨0,-2,0,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,0,2],![⟨10,-10,4,0⟩,⟨0,4,0,0⟩,⟨-2,9,-4,1⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,0,4],![⟨3,-3,1,0⟩,⟨1,0,0,0⟩,⟨-3,2,0,0⟩,⟨0,0,0,0⟩,⟨-1,-2,1,0⟩]⟩,
  ⟨5,![0,1,2,1,0],![⟨5,-5,1,0⟩,⟨1,0,0,0⟩,⟨-5,5,-1,0⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,1,2],![⟨13,-13,0,-1⟩,⟨12,-13,0,0⟩,⟨-12,13,-9,1⟩,⟨0,0,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,1,4],![⟨3,-2,0,0⟩,⟨2,-1,0,0⟩,⟨-4,4,-1,0⟩,⟨0,0,0,0⟩,⟨-2,0,0,0⟩]⟩,
  ⟨5,![0,1,2,3,0],![⟨4,-4,1,0⟩,⟨1,0,0,0⟩,⟨-1,1,0,0⟩,⟨-4,2,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,3,1],![⟨4,-5,0,0⟩,⟨-2,6,-6,1⟩,⟨0,-3,0,0⟩,⟨-6,-1,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,3,2],![⟨6,-1,1,0⟩,⟨3,3,0,0⟩,⟨5,0,1,0⟩,⟨-7,7,0,0⟩,⟨0,0,0,0⟩]⟩,
  ⟨5,![0,1,2,3,4],![⟨3,-2,0,0⟩,⟨0,2,-1,0⟩,⟨-2,3,-1,0⟩,⟨1,-1,0,0⟩,⟨-3,0,0,0⟩]⟩]

/-- 有效编码的每个非空字母第一次出现时等于当前位置。 -/
def allowed (n : ℕ) (u : Fin 5 → Fin 5) :=
  0 < n ∧ (∀ i, u (u i) = u i) ∧ (∀ i, n ≤ i.val → u i = 0) ∧
  (∀ i j : Fin 5, i.val+1 = j.val → j.val < n → u i ≠ u j) ∧
  (n = 5 → u 0 = u 2 → u 2 = u 4 → u 1 ≠ u 3)

instance (n : ℕ) (u : Fin 5 → Fin 5) : Decidable (allowed n u) := by
  unfold allowed
  infer_instance

def digits (a : Fin 1) (b : Fin 2) (c : Fin 3) (d : Fin 4) (e : Fin 5) : Fin 5 → Fin 5 :=
  ![a.castLE (by decide),b.castLE (by decide),c.castLE (by decide),d.castLE (by decide),e]

def listed (n : ℕ) (u : Fin 5 → Fin 5) :=
  ∃ t, (samples t).size = n ∧ ∀ i, (samples t).word i = u i

instance (n : ℕ) (u : Fin 5 → Fin 5) : Decidable (listed n u) := by
  unfold listed
  infer_instance

set_option maxRecDepth 18000
set_option maxHeartbeats 6000000

theorem validity : ∀ t, (samples t).valid := by decide +kernel

theorem tables : ∀ (a : Fin 1) (b : Fin 2) (c : Fin 3) (d : Fin 4) (e : Fin 5) (s : Fin 6),
    allowed s.val (digits a b c d e) → listed s.val (digits a b c d e) := by
  decide +kernel

theorem covers {n : ℕ} (hn : n ≤ 5) (u : Fin 5 → Fin 5)
    (lo : ∀ i, u i ≤ i) (ok : allowed n u) : listed n u := by
  have low (i : Fin 5) : (u i).val < i.val+1 := Nat.lt_succ_of_le (lo i)
  let a : Fin 1 := ⟨(u 0).val,low 0⟩
  let b : Fin 2 := ⟨(u 1).val,low 1⟩
  let c : Fin 3 := ⟨(u 2).val,low 2⟩
  let d : Fin 4 := ⟨(u 3).val,low 3⟩
  have eq : digits a b c d (u 4) = u := by funext i; fin_cases i <;> rfl
  have z := tables a b c d (u 4) ⟨n,Nat.lt_succ_of_le hn⟩
  rw [eq] at z
  exact z ok

end
end EpsNets3D.Transversals.Words
