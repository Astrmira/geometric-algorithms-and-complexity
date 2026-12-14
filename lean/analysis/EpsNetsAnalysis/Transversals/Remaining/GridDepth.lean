module

public import EpsNetsAnalysis.Transversals.Remaining.EntropyMeasure

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob MeasureTheory
open scoped Classical
noncomputable section

def heightFor (d : ℕ) (r : ℝ) := ⌈log r / ((d:ℝ)*log 2)⌉₊

theorem at_scale {d : ℕ} {r : ℝ} (D : 1 ≤ d) (hr : 1 ≤ r) :
    InScale d (heightFor d r) r := by
  have rp : 0 < r := by linarith
  have p := log_pos (by norm_num : (1:ℝ)<2)
  have dp : 0 < (d:ℝ) := Nat.cast_pos.mpr D
  have z := mul_pos dp p
  have a : log r ≤ (heightFor d r:ℝ)*((d:ℝ)*log 2) :=
    (div_le_iff₀ z).mp (Nat.le_ceil _)
  have u : (heightFor d r:ℝ) < log r / ((d:ℝ)*log 2)+1 :=
    Nat.ceil_lt_add_one (div_nonneg (log_nonneg hr) z.le)
  have b := (lt_div_iff₀ z).mp (sub_lt_iff_lt_add.mpr u)
  rw [InScale,count_cells,Nat.cast_pow,Nat.cast_pow,Nat.cast_ofNat]
  refine ⟨hr,?_,?_⟩
  · rw [← log_le_log_iff rp (by positivity),log_pow,log_pow]
    linarith only [a]
  · rw [← log_le_log_iff (by positivity) (by positivity),log_mul (by positivity) rp.ne',
      log_pow,log_pow,log_pow]
    linarith only [b]

variable {d h : ℕ}

def middle (q : Cube d h) : Point d := fun i => (q i).val + 1/2

def Deep (i : Cube d h) (x : Point d) :=
  ∀ k, ((i k).val:ℝ) < x k ∧ x k < (i k).val+1

theorem Deep.inside {i : Cube d h} {x : Point d} (h : Deep i x) : Inside i x :=
  fun k => ⟨(h k).1.le,(h k).2.le⟩

theorem Deep.unique {i j : Cube d h} {x : Point d} (a : Deep i x) (b : Inside j x) : i = j := by
  funext k
  apply Fin.ext
  rcases lt_trichotomy (i k).val (j k).val with l|l|l
  · have q : ((i k).val:ℝ)+1 ≤ (j k).val := by exact_mod_cast l
    linarith [a k,b k]
  · exact l
  · have q : ((j k).val:ℝ)+1 ≤ (i k).val := by exact_mod_cast l
    linarith [a k,b k]

end
end EpsNets3D.Transversals.GridEntropy
